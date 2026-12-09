import Image from "next/image";
import { Tag } from "@/components/Tag";
import type { Media, Project } from "@/content/projects";

type ProjectCardProps = {
  project: Project;
};

/** Shared look for the GitHub / live site links. */
const linkClass =
  "text-sm font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Shared frame for images and videos: rounded, bordered, 16:9. */
const mediaFrame =
  "aspect-video w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800";

/**
 * One screenshot or demo video.
 * Images use Next.js <Image> (automatic resizing and lazy loading) inside a
 * fixed 16:9 frame, so cards stay even without knowing each image's size.
 */
function MediaItem({ media }: { media: Media }) {
  if (media.type === "image") {
    return (
      <div className={`relative ${mediaFrame}`}>
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes="(min-width: 768px) 720px, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <figure>
      {/* preload="metadata" loads only size and duration, not the whole file. */}
      <video
        src={media.src}
        poster={media.poster}
        controls
        preload="metadata"
        className={mediaFrame}
      />
      {media.caption && (
        <figcaption className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          {media.caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * A single project: optional media, title, summary, highlights,
 * technologies and links. Empty parts are left out entirely, so a project
 * without media or links never shows empty frames or buttons.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const { title, summary, highlights, tech, links, media } = project;
  const hasLinks = Boolean(links.github || links.live);

  return (
    <article className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
      {media && media.length > 0 && (
        <div className="mb-6 space-y-4">
          {media.map((item) => (
            <MediaItem key={item.src} media={item} />
          ))}
        </div>
      )}

      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-zinc-700 dark:text-zinc-300">{summary}</p>

      {highlights.length > 0 && (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}

      {tech.length > 0 && (
        <ul
          aria-label={`${title} technologies`}
          className="mt-5 flex flex-wrap gap-2"
        >
          {tech.map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
        </ul>
      )}

      {hasLinks && (
        <div className="mt-6 flex flex-wrap gap-6">
          {/*
            aria-label adds the project title, so screen readers hear
            "PawfectPal on GitHub" rather than many identical "GitHub" links.
            It still contains the visible text, as accessibility rules require.
          */}
          {links.github && (
            <a
              href={links.github}
              aria-label={`${title} on GitHub`}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
          )}
          {links.live && (
            <a
              href={links.live}
              aria-label={`${title} live site`}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Live site
            </a>
          )}
        </div>
      )}
    </article>
  );
}
