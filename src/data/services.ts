export type Service = {
  id: string;
  title: string;
  body: string;
};

export const services: Service[] = [
  {
    id: "web-apps",
    title: "Web applications",
    body: "Complete products in Next.js and React, with accounts, permissions and layouts that work on a phone.",
  },
  {
    id: "mobile-apps",
    title: "Mobile apps",
    body: "Apps for iPhone and Android in React Native, connected to the same APIs and data as your website.",
  },
  {
    id: "backends",
    title: "APIs and databases",
    body: "REST APIs in Node.js and Express, with SQL data models that keep the data correct as the product grows.",
  },
  {
    id: "dashboards",
    title: "Dashboards and internal tools",
    body: "Admin panels, reports and tools that replace spreadsheets and manual work.",
  },
];

export type TerminalLine = {
  kind: "cmd" | "info" | "ok" | "wait" | "ship";
  text: string;
};

export type WorkflowStep = {
  index: string;
  title: string;
  body: string;
  /** Steps a human owns, highlighted to show where reliability comes from. */
  human?: boolean;
  /** What the agent terminal prints during this step of the demo. */
  terminal: TerminalLine[];
};

/** Agent-assisted delivery, demonstrated on a sample "Shipment Tracker" app. */
export const agentWorkflow: WorkflowStep[] = [
  {
    index: "01",
    title: "Plan",
    body: "Break the work into clear steps and set the rules the agent follows.",
    human: true,
    terminal: [
      { kind: "cmd", text: 'claude "build a shipment tracker"' },
      { kind: "info", text: "plan: 3 tasks · tracking page, status API, tests" },
    ],
  },
  {
    index: "02",
    title: "Build",
    body: "Agents write the code in small, focused changes.",
    terminal: [
      { kind: "info", text: "editing app/track/[id]/page.tsx" },
      { kind: "info", text: "editing app/api/shipments/route.ts" },
    ],
  },
  {
    index: "03",
    title: "Test",
    body: "Type checks, linting, and tests run on every change.",
    terminal: [
      { kind: "info", text: "running type check, lint, tests…" },
      { kind: "ok", text: "12 tests passed" },
    ],
  },
  {
    index: "04",
    title: "Review",
    body: "I read every line before it ships. Nothing merges unreviewed.",
    human: true,
    terminal: [
      { kind: "wait", text: "waiting for human review…" },
      { kind: "ok", text: "approved by Abdirahman" },
    ],
  },
  {
    index: "05",
    title: "Ship",
    body: "Deploy, gather feedback, and iterate quickly.",
    terminal: [{ kind: "ship", text: "deployed, shipment tracker is live" }],
  },
];
