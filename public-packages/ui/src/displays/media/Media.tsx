"use client";

import "./media.css";

import Image from "next/image";
import { type ComponentProps, type ReactNode, useState } from "react";

import { ArrowRight, ArrowUpRight, ImageOff, Link2, Play } from "lucide-react";

import { Button, buttonVariants } from "../../actions/button";
import { cardVariants } from "../../cards/card";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";
import { getSocialWork } from "./social-work";
import { isMediaUrl, isNativeVideo } from "./sources";

type PreviewDetails = {
  label?: string;
  title: string;
  description?: string;
  link?: { href: string; label: string };
};

type MediaBaseProps = Omit<ComponentProps<"figure">, "children" | "ref" | "title"> & {
  /** Caption under the media. It turns the media into a figure; omit to hide it. */
  caption?: string;
  /** A cover fills a caller-sized frame without the card surface. */
  presentation?: "card" | "cover";
  /** Preload the cover image at high priority. Use for the one image above the fold. */
  priority?: boolean;
  /** Optional editorial copy below the media. The image description stays independent. */
  details?: PreviewDetails;
  loadLabel?: string;
  unloadLabel?: string;
  /** Shown above the title when the image is missing or fails to load. */
  unavailableLabel?: string;
};

type MediaSourceProps = {
  /**
   * Describes the media: image description, video name and link text. Pass an empty string for a
   * decorative image; it then shows no message when it fails to load.
   */
  title: string;
  /** Public Instagram or Pinterest post. Opens in a new tab; no feed is loaded. */
  sourceUrl?: string;
  /** Cover image. Only http(s) and same-origin paths render. */
  imageUrl?: string;
  /**
   * How wide the cover is shown, such as `100vw`. Next.js then serves resized copies through the
   * app server, so remote hosts must be in `images.remotePatterns`. Omit to load the URL directly.
   */
  sizes?: string;
  /** Eleven-character YouTube video ID. The embed loads only after consent. */
  youtubeId?: string;
  /** Video file. Only http(s) and same-origin paths render. */
  videoUrl?: string;
  /** WebVTT captions. Serve them from the page's own origin; browsers block other origins. */
  captionsUrl?: string;
  children?: never;
};

type MediaCustomProps = {
  title?: string;
  /** Custom media, such as a VideoPlayer, shown in place of the built-in image, video or link. */
  children: ReactNode;
  sourceUrl?: never;
  imageUrl?: never;
  sizes?: never;
  youtubeId?: never;
  videoUrl?: never;
  captionsUrl?: never;
};

export type MediaProps = MediaBaseProps & (MediaSourceProps | MediaCustomProps);

function panelClass(loaded = false) {
  return cn(
    "grid min-w-0 gap-sm [&_a]:h-auto [&_a]:whitespace-normal [&_a]:wrap-anywhere [&_button]:h-auto [&_button]:whitespace-normal [&_button]:wrap-anywhere",
    loaded ? "[&_a]:min-h-9 [&_button]:min-h-9" : "[&_a]:min-h-10 [&_button]:min-h-10",
  );
}

const youtubeIdPattern = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Shows a work's cover, video or source link, or your own media, with an optional caption.
 * Third-party media loads only after the visitor asks.
 */
export function Media(props: MediaProps) {
  return (
    <MediaContent
      key={`${props.youtubeId}:${props.imageUrl}:${props.sourceUrl}:${props.videoUrl}`}
      {...props}
    />
  );
}

function MediaContent({
  title,
  caption,
  details,
  children,
  imageUrl,
  youtubeId,
  videoUrl,
  captionsUrl,
  sourceUrl,
  presentation = "card",
  priority = false,
  sizes,
  loadLabel = "Load YouTube video",
  unloadLabel = "Unload video",
  unavailableLabel = "Media unavailable",
  className,
  ...props
}: MediaProps) {
  const label = title ?? "";
  const video = youtubeId && youtubeIdPattern.test(youtubeId) ? youtubeId : null;
  const work = getSocialWork(sourceUrl ?? "");
  const native = isNativeVideo(videoUrl) ? videoUrl : null;
  const socialWork = work && work.provider !== "youtube" ? work : null;
  const cover = presentation === "cover";
  const Root = caption ? "figure" : "div";

  return (
    <Root
      className={cn(
        cover
          ? "relative overflow-hidden"
          : cn(
              cardVariants({ layout: "custom", type: "elevated" }),
              "w-full gap-5 rounded-3xl border-[color:var(--media-stroke)] bg-card p-[calc(var(--spacing-md)-1px)] inset-shadow-none",
              details && "pb-[calc(var(--spacing-lg)-1px)]",
              "[[data-slot=collection-media]_&]:border-0 [[data-slot=collection-media]_&]:p-0 [[data-slot=collection-media]_&]:shadow-none",
            ),
        className,
      )}
      data-slot="media"
      {...props}
    >
      {children}
      {native && (
        // biome-ignore lint/a11y/useMediaCaption: the author supplies the optional captions track.
        <video
          aria-label={label}
          className="aspect-video w-full rounded-2xl bg-muted object-contain ring-1 ring-border/40 ring-inset"
          controls
          playsInline
          poster={isMediaUrl(imageUrl) ? imageUrl : undefined}
          preload="none"
        >
          <source src={native} />
          {isMediaUrl(captionsUrl) && (
            <track default kind="captions" label="Captions" src={captionsUrl} />
          )}
        </video>
      )}
      {!native && !children && (
        <CoverImage
          cover={cover}
          hasSource={Boolean(video || socialWork)}
          imageUrl={imageUrl}
          label={label}
          priority={priority}
          sizes={sizes}
          unavailableLabel={unavailableLabel}
        />
      )}
      {video && (
        <VideoPanel loadLabel={loadLabel} title={label} unloadLabel={unloadLabel} video={video} />
      )}
      {socialWork && (
        <SourcePanel
          href={`https://www.${socialWork.provider}.com${socialWork.id}`}
          provider={socialWork.provider === "instagram" ? "Instagram" : "Pinterest"}
          title={label}
        />
      )}
      {details && <MediaDetails {...details} />}
      {caption && (
        <figcaption className="px-s text-base leading-relaxed wrap-anywhere text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </Root>
  );
}

function CoverImage({
  cover,
  priority,
  imageUrl,
  label,
  hasSource,
  sizes,
  unavailableLabel,
}: {
  imageUrl?: string;
  sizes?: string;
  label: string;
  cover: boolean;
  priority: boolean;
  hasSource: boolean;
  unavailableLabel: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const image = isMediaUrl(imageUrl);
  return (
    <>
      {image && imageUrl && !imageFailed && (
        <div
          className={
            cover
              ? "absolute inset-0"
              : "relative grid aspect-[3/2] max-h-[18.75rem] w-full place-items-center overflow-hidden rounded-2xl bg-muted after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-border/40 after:ring-inset [[data-slot=collection-media]_&]:size-full [[data-slot=collection-media]_&]:rounded-none"
          }
          data-slot="media-cover"
        >
          {/* Without `sizes` the visitor's browser loads the caller's URL directly, never the app server. */}
          <Image
            alt={label}
            className={
              cover
                ? "absolute inset-0 size-full max-w-none object-cover"
                : "absolute inset-0 mx-auto h-full w-full max-w-[36.25rem] object-cover"
            }
            fetchPriority={priority ? "high" : undefined}
            height={800}
            loading={priority ? undefined : "lazy"}
            onError={() => setImageFailed(true)}
            preload={priority}
            referrerPolicy="no-referrer"
            sizes={sizes}
            src={imageUrl}
            unoptimized={!sizes}
            width={1200}
          />
        </div>
      )}
      {label && (image ? imageFailed : !hasSource) && (
        <div className="flex items-start gap-sm wrap-anywhere" role="status">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
            <ImageOff aria-hidden="true" className="size-4.5" />
          </span>
          <div className="grid gap-xs">
            <Typography
              as="p"
              className="font-mono text-xs leading-4 font-medium tracking-[0.06em] text-muted-foreground"
              variant="inherit"
            >
              {unavailableLabel}
            </Typography>
            <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
              {label}
            </Typography>
          </div>
        </div>
      )}
    </>
  );
}

function MediaDetails({ label, title, description, link }: PreviewDetails) {
  return (
    <div className="grid min-w-0 gap-2.5 px-s wrap-anywhere" data-slot="media-details">
      {label && (
        <Typography
          as="p"
          className="font-mono text-xs leading-4 font-medium tracking-[0.06em] text-muted-foreground"
          variant="inherit"
        >
          {label}
        </Typography>
      )}
      <Typography
        as="h3"
        className="text-2xl leading-tight font-semibold tracking-[-0.02em] text-foreground"
        variant="inherit"
      >
        {title}
      </Typography>
      {description && (
        <Typography
          as="p"
          className="text-base leading-relaxed text-muted-foreground"
          variant="inherit"
        >
          {description}
        </Typography>
      )}
      {link && isMediaUrl(link.href) && (
        <a
          className="mt-3.5 inline-flex w-fit max-w-full items-center gap-1.5 rounded-sm text-[0.9375rem] leading-[1.375rem] font-medium text-primary outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          href={link.href}
        >
          {link.label}
          <ArrowRight aria-hidden="true" className="size-4 shrink-0" data-slot="media-arrow" />
        </a>
      )}
    </div>
  );
}

/** The clicked button leaves the page when the panel changes, so its replacement takes focus. */
function focusReplacement(button: HTMLButtonElement | null) {
  button?.focus({ preventScroll: true });
}

function VideoPanel({
  video,
  title,
  loadLabel,
  unloadLabel,
}: {
  video: string;
  title: string;
  loadLabel: string;
  unloadLabel: string;
}) {
  const [state, setState] = useState<"consent" | "loading" | "ready" | "unloaded">("consent");
  const loaded = state === "loading" || state === "ready";

  return (
    <div
      className={cn(
        panelClass(loaded),
        state !== "consent" &&
          "motion-safe:motion-fade [--motion-fade-duration:var(--transition-medium)]",
      )}
      key={loaded ? "player" : "consent"}
    >
      {loaded ? (
        <>
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border/40 bg-muted">
            <iframe
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
              loading="lazy"
              onLoad={() => setState("ready")}
              referrerPolicy="strict-origin-when-cross-origin"
              src={`https://www.youtube-nocookie.com/embed/${video}`}
              title={title}
            />
          </div>
          <Typography
            as="p"
            className="text-sm text-muted-foreground"
            role="status"
            variant="inherit"
          >
            {state === "ready"
              ? "If playback is unavailable or blocked, open the original video below."
              : "Loading YouTube. If it is blocked or unavailable, open the original below."}
          </Typography>
          <Button onClick={() => setState("unloaded")} ref={focusReplacement} variant="outline">
            {unloadLabel}
          </Button>
        </>
      ) : (
        <>
          <MediaIdentity provider="YouTube" title={title} />
          <Typography as="p" color="muted" variant="small">
            Loading this video connects to YouTube. You can open the original instead.
          </Typography>
          <Button
            aria-label={`${loadLabel}: ${title}`}
            onClick={() => setState("loading")}
            ref={state === "unloaded" ? focusReplacement : undefined}
            variant="primary"
          >
            {loadLabel}
          </Button>
        </>
      )}
      <a
        aria-label={`Open original: ${title}`}
        className={buttonVariants({ variant: "outline" })}
        href={`https://www.youtube.com/watch?v=${video}`}
        rel="noopener noreferrer"
        target="_blank"
      >
        Open original
        <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}

function SourcePanel({ href, provider, title }: { href: string; provider: string; title: string }) {
  return (
    <div className={panelClass()}>
      <MediaIdentity provider={provider} title={title} />
      <Typography as="p" color="muted" variant="small">
        Selected public work on {provider}. Open the original to view it; no account feed or
        tracking script is loaded here.
      </Typography>
      <a
        aria-label={`Open original: ${title}`}
        className={buttonVariants({ variant: "outline" })}
        href={href}
        rel="noopener noreferrer"
        target="_blank"
      >
        Open original
        <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}

function MediaIdentity({ provider, title }: { provider: string; title: string }) {
  return (
    <div className="flex items-center gap-sm">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-primary">
        {provider === "YouTube" ? (
          <Play aria-hidden="true" className="size-4.5" />
        ) : (
          <Link2 aria-hidden="true" className="size-4.5" />
        )}
      </span>
      <div className="grid min-w-0 gap-0.5">
        <Typography
          as="p"
          className="font-mono text-xs leading-4 font-medium tracking-[0.06em] text-muted-foreground uppercase"
          variant="inherit"
        >
          {provider === "YouTube" ? "YouTube · External media" : `${provider} · External link`}
        </Typography>
        <Typography
          as="p"
          className="text-base leading-5.5 font-semibold wrap-anywhere text-foreground"
          variant="inherit"
        >
          {title}
        </Typography>
      </div>
    </div>
  );
}
