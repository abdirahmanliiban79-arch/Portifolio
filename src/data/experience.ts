export type ExperienceEntry = {
  id: string;
  title: string;
  org: string;
  period: string;
  summary: string;
};

/** Newest first. */
export const experience: ExperienceEntry[] = [
  {
    id: "jamhuriya",
    title: "Computer & IT (Data Science and AI)",
    org: "Jamhuriya University of Science and Technology",
    period: "Oct 2026 to present",
    summary: "University studies in computing, with a focus on data science and artificial intelligence.",
  },
  {
    id: "independent",
    title: "Creator of Darsi",
    org: "Independent",
    period: "2026",
    summary:
      "Designed, built and deployed a class management system: the database, the app, the tests and the server it runs on.",
  },
  {
    id: "dugsiiye",
    title: "Full-Stack Software Engineer Program",
    org: "Dugsiiye",
    period: "Nov 2025 to present",
    summary:
      "Hands-on training across frontend, backend, APIs, databases, authentication, deployment and debugging.",
  },
];
