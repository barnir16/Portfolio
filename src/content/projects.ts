/**
 * Portfolio projects, shown in the Projects section.
 *
 * Order matters: projects appear in the same order as in the list below,
 * most significant first. To reorder, move an entry - no numbering needed.
 */

/**
 * A screenshot or demo video attached to a project.
 * The "type" field tells the two apart, and TypeScript then requires the
 * right fields for each: alt text for images, a poster image for videos.
 */
export type Media =
  | {
      type: "image";
      /** Path inside /public, e.g. "/projects/pawfectpal/home.png". */
      src: string;
      /** Describes the image for screen readers. Required on purpose. */
      alt: string;
    }
  | {
      type: "video";
      /** Path inside /public, e.g. "/projects/pawfectpal/demo.mp4". */
      src: string;
      /** Still image shown before the video plays. Required on purpose. */
      poster: string;
      /** Optional short text under the video. */
      caption?: string;
    };

export type Project = {
  title: string;
  /** One or two lines shown at the top of the card. */
  summary: string;
  /** Key points, shown as a bullet list. */
  highlights: string[];
  /** Technologies, each shown as a Tag. */
  tech: string[];
  /** Both optional - a coursework project may have no live site. */
  links: {
    github?: string;
    live?: string;
  };
  /** Optional - a card works without media; add screenshots or demos later. */
  media?: Media[];
};

/** Filled in by the Projects chunk. */
export const projects: Project[] = [];
