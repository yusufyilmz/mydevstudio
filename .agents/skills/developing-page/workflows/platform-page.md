# Platform page

For product pages such as the homepage, pricing, legal and sign-in. The root layout already draws the frame; the [platform slots](../../../../apps/devstudio/src/app/@header/(platform)/page.tsx) under `@header` and `@footer` give each URL its header and footer. Add a `page.tsx` to both for a new page.

1. Read [product direction](../../repo-product-direction/SKILL.md). Match claims to the [feature inventory](../../../../docs/features.md).
2. Add the route under `apps/devstudio/src/app/(platform)` and the screen under `apps/devstudio/src/components/platform/<page>`. Keep the English and Turkish routes on one shared screen.
3. A new URL gets no header or footer until `getPageChrome` returns one for it. Add the case there with its test.
4. Compose the page from shared sections and blocks. Follow the [legal page](../../../../apps/devstudio/src/components/platform/legal/LegalPage.tsx):

```tsx
import { Section } from "@mystudio/ui/section";
import { SectionHeading } from "@mystudio/ui/section-heading";

<Section
  aria-labelledby="pricing-heading"
  header={<SectionHeading id="pricing-heading" level={1} title={labels.title} />}
>
  {/* Content */}
</Section>;
```

- Do not add `<main>`, a header or a footer.
- The content column is full width. Each `Section` sets its own content width.
- The first section or hero owns the `h1`. Later sections use level 2.
- A hero such as `HeroBlock` may draw its own background. Do not add a page background behind it.
- Set the title, description and language alternates in `metadata`, and add public pages to the sitemap.
