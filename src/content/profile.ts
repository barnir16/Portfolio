/**
 * Personal details shown in the About section.
 *
 * All About text lives here instead of inside the component, so updating
 * the bio or a link is a data change - no component code needs touching.
 * The Profile type makes TypeScript flag missing or misspelled fields.
 */

/** A link to an external profile, e.g. GitHub or LinkedIn. */
export type ProfileLink = {
  /** Visible link text, e.g. "GitHub". */
  label: string;
  /** Full https address. */
  href: string;
};

export type Profile = {
  name: string;
  /** Short line shown under the name. */
  title: string;
  /** Optional portrait. To swap it, use a new file name (images are cached by name). */
  photo?: { src: string; alt: string };
  /** Bio paragraphs, rendered in order. */
  bio: string[];
  /** Optional light closing line. */
  funFact?: string;
  /** Public contact email, shown as a mailto link. */
  email: string;
  links: ProfileLink[];
  /**
   * Path to the public CV inside /public, e.g. "/cv/Bar_Muller_Nir_CV.pdf".
   * Leave undefined until a public version (no phone or address) exists -
   * the "Download CV" button is hidden while this is missing.
   */
  cvUrl?: string;
};

export const profile: Profile = {
  name: "Bar Muller Nir",
  title: "Computer Science student",
  photo: { src: "/profile/photo.png", alt: "Portrait of Bar Muller Nir" },
  bio: [
    "I'm a Computer Science student at Holon Institute of Technology (B.Sc., expected graduation September 2027).",
    "I bring seven years of embedded security operations at Meta (via Team3), growing from Security Officer and service representative to SOC Supervisor, leading shift teams responsible for multiple sites. Along the way I trained new staff and used data analysis that helped reduce alarm incidents by over 30% across tested sites.",
    "Today I build software and keep learning new tools and technologies every day. My most recent project is PawfectPal, a live pet-care platform built with FastAPI, React, PostgreSQL and Gemini AI.",
  ],
  funFact:
    "Off the keyboard: former U18 national-level rower, with 2nd and 3rd place finishes.",
  email: "barnir16@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/barnir16" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/bar-muller-nir-a491bb215/",
    },
  ],
  // cvUrl: added once the public CV (without phone and address) is in /public/cv/
};
