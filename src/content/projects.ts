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

/** Most significant first - this order is the order on the page. */
export const projects: Project[] = [
  {
    title: "PawfectPal",
    summary:
      "A live pet-care platform with AI features: pet profiles and tracking, service-provider search, a marketplace and chat.",
    highlights: [
      "Led development end-to-end, with primary ownership of the backend, REST API, database and deployment",
      "Integrated Google's Gemini AI: a context-engineered pet-care chatbot using pet health and behavior data, plus a text-refinement feature",
      "Wrote automated tests, a GitHub Actions CI workflow and setup guides",
      "Re-imagined from PawfectPlanner as a deployed web platform",
    ],
    tech: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "Gemini AI",
      "GitHub Actions",
    ],
    links: {
      github: "https://github.com/barnir16/PawfectPal",
      live: "https://pawfectpal-production-2f07.up.railway.app",
    },
  },
  {
    title: "PawfectPlanner Android",
    summary:
      "A Kotlin Android version of PawfectPlanner, with extra features such as home-screen widgets.",
    highlights: [
      "Built with MVVM architecture, Room for local storage and the Navigation Component",
      "Material Design 3 interface with home-screen widgets",
    ],
    tech: ["Kotlin", "Android", "MVVM", "Room", "Material Design 3"],
    links: {
      github: "https://github.com/barnir16/PawfectPlanner-Android",
    },
  },
  {
    title: "QueueManagerCafe",
    summary:
      "A reusable Java queue-handling library, and a cafe system built on it to demonstrate it.",
    highlights: [
      "Built the queue-handling library first and packaged it as a reusable JAR",
      "Led development of a cafe system that runs custom and pre-made queues using the library",
      "Designed with OOP and the Strategy Pattern, tested with JUnit",
    ],
    tech: ["Java", "OOP", "Strategy Pattern", "JUnit"],
    links: {
      github: "https://github.com/barnir16/QueueManagerCafe",
    },
  },
  {
    title: "Diabetes Prediction",
    summary:
      "A team machine-learning project predicting diabetes with supervised learning.",
    highlights: [
      "Took primary ownership of data cleaning, feature engineering and model experimentation",
      "Compared regression models with cross-validation and grid search",
      "Orthogonal Matching Pursuit (OMP) achieved the best cross-validation result",
    ],
    tech: ["Python", "Pandas", "scikit-learn", "Jupyter"],
    links: {
      github: "https://github.com/barnir16/HIT_ML_DIABETES",
    },
  },
  {
    title: "PawfectPlanner",
    summary:
      "The original pet-care planner: a Python web app built as microservices, and the starting point for PawfectPal.",
    highlights: [
      "Built independently as microservices running in local Docker containers",
      "Integrated an external API",
      "Added a Gemini-powered, prompt- and context-engineered chatbot",
    ],
    tech: ["Python", "Docker", "Microservices", "Gemini AI"],
    links: {
      github: "https://github.com/EASS-HIT-PART-A-2024-CLASS-VI/PawfectPlanner",
    },
  },
];
