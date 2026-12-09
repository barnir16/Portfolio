/**
 * Career and education timeline, shown in the Journey section.
 *
 * Order matters: entries appear in the same order as in the list below,
 * newest first. To reorder, move an entry - no numbering needed.
 */

export type JourneyEntry = {
  /** Role or degree, e.g. "SOC Supervisor". */
  title: string;
  /** Where, e.g. "Holon Institute of Technology". */
  organization: string;
  /**
   * Shown exactly as written, e.g. "May 2022 - Jun 2025".
   * Plain text on purpose: "Expected graduation September 2027" is not
   * a start/end date pair, and text needs no date-formatting code.
   */
  period: string;
  /** Optional key points, shown as a bullet list. */
  highlights?: string[];
};

/** Newest first - this order is the order on the page. */
export const journey: JourneyEntry[] = [
  {
    title: "B.Sc. in Computer Science",
    organization: "Holon Institute of Technology",
    period: "Expected graduation September 2027",
  },
  {
    title: "SOC Supervisor",
    organization: "Meta - embedded operations (via Team3)",
    period: "May 2022 - Jun 2025",
    highlights: [
      "Supervised 2-3 employees per shift in a 24/7 security operations center covering four offices and other services",
      "Analyzed operational data in Google Sheets and recommended changes that reduced alarm incidents by over 30% across tested sites",
      "Trained security, SOC and reception staff, and coordinated with teams across multiple countries",
      "Recognized as Outstanding Employee 11 times across both Meta roles",
    ],
  },
  {
    title: "Security Officer and service representative",
    organization: "Meta - embedded operations (via Team3)",
    period: "Jul 2018 - May 2022",
    highlights: [
      "Monitored live systems across rotating 24/7 shifts, handling initial troubleshooting and escalating complex issues with structured documentation",
    ],
  },
  {
    title: "Crew Lead",
    organization: "Israeli Navy - Shayetet 3",
    period: "Jul 2015 - Mar 2018",
    highlights: [
      "Led the weapons and seamanship teams within the crew",
      "Assigned work, ran training and conducted audits for team members",
    ],
  },
];
