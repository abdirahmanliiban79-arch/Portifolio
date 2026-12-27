/** The featured project. */
export const project = {
  name: "Darsi",
  summary:
    "A class management system for students and teachers. Lessons, quizzes and assignments sit in one place, sorted by semester, subject and week, instead of getting lost in a group chat.",
  url: "https://darsi.date",
  urlLabel: "Visit darsi.date",
  image: {
    src: "/darsi.jpg",
    width: 2560,
    height: 950,
    alt: "Darsi's landing page, with the headline “Every AI263 lesson, in one place” beside a sample list of weekly lessons.",
  },
  details: [
    {
      title: "Answers lock when a quiz is submitted",
      body: "Transactions and row locks make sure an answer can never be saved after the quiz has been submitted and marked.",
    },
    {
      title: "Open pages update by themselves",
      body: "PostgreSQL LISTEN/NOTIFY and server-sent events push changes to every page that is already open.",
    },
    {
      title: "Students and teachers have separate access",
      body: "Role-based access, hashed session tokens, sign-in rate limits and security headers protect each account.",
    },
    {
      title: "Releases are checked, then deployed",
      body: "GitHub Actions lints the code, checks dependencies, builds and starts the app, then deploys it to a Linux VPS over SSH.",
    },
  ],
  testing: "More than 1,000 automated tests cover the app.",
  stack: ["TypeScript", "Node.js", "Next.js", "PostgreSQL", "Vitest", "GitHub Actions", "a Linux VPS"],
};
