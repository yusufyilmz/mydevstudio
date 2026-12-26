-- Warn before publishing sample content that a finished starter design left in place.
-- Design sections live in builder records, so they cannot use private.pageforge_samples,
-- which references public.site_sections.
create table private.pageforge_design_samples (
  page_id uuid not null,
  section_id uuid not null,
  site_id uuid not null,
  owner_id uuid not null,
  original jsonb not null,
  primary key (page_id, section_id),
  foreign key (page_id, site_id, owner_id) references public.site_pages(id, site_id, owner_id) on delete cascade
);
alter table private.pageforge_design_samples enable row level security;
revoke all on private.pageforge_design_samples from public, anon, authenticated;

-- The footers that ship with a starter. Replace this function when one is added or
-- changed, and keep the earlier ones: sites made before the change still hold them.
create function private.pageforge_is_sample_footer(footer text) returns boolean
language sql immutable set search_path = '' as $$
  select coalesce(footer in (
    '12 Example Street, Old Town · Tuesday to Sunday, 12:00 – 22:00',
    'Riverside and nearby streets · Monday to Saturday, 08:00 – 18:00',
    'Lisbon · Product and web design · hello@example.com'
  ), false)
$$;
revoke all on function private.pageforge_is_sample_footer(text) from public, anon, authenticated;

-- Stores a page's first design and records its sections as samples in one transaction,
-- so sample content is never stored without its record.
create function public.pageforge_save_starter_design(
  target_site uuid, target_page uuid, base_page_revision integer, payload jsonb
) returns integer language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  saved integer;
begin
  if not exists (select from public.sites where id=target_site and owner_id=actor and archived_at is null) then
    raise exception 'Site not found' using errcode='P0002';
  end if;
  if payload->>'kind' is distinct from 'page' then
    raise exception 'Invalid builder record' using errcode='22023';
  end if;
  -- Expected revision 0: a retried request fails here, before it can touch the design or the samples.
  saved := public.pageforge_save_builder_record(target_site, target_page, 0, base_page_revision, payload);
  insert into private.pageforge_design_samples(page_id, section_id, site_id, owner_id, original)
    select target_page, (item->>'id')::uuid, target_site, actor, item->'document'
    from jsonb_array_elements(payload#>'{page,sections}') item
    -- A row that is only a picture has an empty section on top, with nothing to edit.
    where not (item#>>'{document,kind}' = 'composition' and item#>'{document,content}' = '[]'::jsonb
      and not (item->'document') ?| array['cover','header','footer'])
    on conflict (page_id, section_id) do nothing;
  return saved;
end $$;
revoke all on function public.pageforge_save_starter_design(uuid,uuid,integer,jsonb) from public, anon, authenticated;
grant execute on function public.pageforge_save_starter_design(uuid,uuid,integer,jsonb) to authenticated;

-- As in 20261220210000, with design samples and the sample footer.
create or replace function private.pageforge_review(target_site uuid) returns jsonb
language sql stable set search_path = '' as $$
  with eligible as materialized (select private.pageforge_public_draft_ids(target_site) ids),
  pages as materialized (
    select p.*,p.id=any(e.ids) included,coalesce(a.audience,'private') audience,
      coalesce(a.revision,0) audience_revision,
      exists (select from jsonb_path_query(p.content,'$.**.pageId') ref
        where not ((ref#>>'{}')::uuid=any(e.ids))) unavailable_links
    from private.pageforge_review_pages(target_site) p cross join eligible e
    left join private.pageforge_page_audiences a on a.page_id=p.id and a.site_id=target_site and a.owner_id=auth.uid()
  )
  select jsonb_build_object(
    'handle', site.handle, 'settings', site.settings, 'active', site.active_release_id,
    'pages', draft.pages, 'unapprovedImages', images.unapproved, 'samples', sample.labels,
    'sampleFooter', footer.sample,
    'token', md5(jsonb_build_array(site.release_epoch,site.handle,site.settings,draft.pages,images.unapproved,sample.labels,footer.sample)::text),
    'history', history.items, 'livePages', live.items, 'liveTranslations', coalesce(current_release.settings->'translations','[]'::jsonb)
  )
  from public.sites site
  left join private.pageforge_releases current_release on current_release.id=site.active_release_id
    and current_release.site_id=site.id and current_release.owner_id=site.owner_id
  cross join lateral (
    select coalesce(jsonb_agg(jsonb_build_object(
      'id', p.id,'slug',p.slug,'revision',p.revision,'builderRevision',p.builder_revision,'stale',p.stale,
      'title',p.content#>>'{document,title}','visible',jsonb_array_length(p.content->'sections')>0,
      'audience',p.audience,'included',p.included,'audienceRevision',p.audience_revision,
      'unavailableLinks',p.included and p.unavailable_links,
      'liveAudience',case when saved.page_id is null then 'private' else 'public' end
    ) order by p.slug),'[]'::jsonb) pages from pages p
    left join private.pageforge_release_pages saved on saved.release_id=current_release.id and saved.page_id=p.id
  ) draft
  cross join lateral (
    select coalesce(jsonb_agg(jsonb_build_object('id',r.id,'path',r.path,'title',r.title,
      'changed',p.content is distinct from saved.content) order by r.path),'[]'::jsonb) items
    from private.pageforge_release_routes(current_release.id) r
    join private.pageforge_release_pages saved on saved.release_id=current_release.id and saved.page_id=r.id
    left join pages p on p.id=r.id
  ) live
  cross join lateral (
    select count(*) unapproved from pages p
    cross join lateral private.pageforge_section_asset_ids(p.content) used(asset_id)
    left join private.pageforge_assets asset on asset.id=used.asset_id
      and asset.site_id=site.id and asset.owner_id=site.owner_id
    where p.included and (asset.approved_at is null or asset.revoked_at is not null)
  ) images
  cross join lateral (
    select coalesce(jsonb_agg(p.content#>>'{document,title}' order by p.slug,item->>'id'),'[]'::jsonb) labels
    from pages p cross join lateral jsonb_array_elements(p.content->'sections') item
    where p.included and (
      exists (select from private.pageforge_samples s
        where s.section_id::text=item->>'id' and s.original=item->'document')
      -- The review reads a design without its disabled parts, so read the recorded copy the same way.
      or exists (select from private.pageforge_design_samples d
        where d.page_id=p.id and d.site_id=site.id and d.owner_id=site.owner_id
          and d.section_id::text=item->>'id'
          and private.pageforge_visible_section(d.original)=item->'document')
    )
  ) sample
  cross join lateral (
    select private.pageforge_is_sample_footer(site.settings->>'footer') sample
  ) footer
  cross join lateral (
    select coalesce(jsonb_agg(jsonb_build_object('id', id, 'createdAt', created_at, 'number', generation)
      order by generation desc), '[]'::jsonb) items
    from (select id, created_at, generation from private.pageforge_releases where site_id = site.id order by generation desc limit 20) recent
  ) history
  where site.id = target_site and site.owner_id = auth.uid() and site.archived_at is null
$$;
