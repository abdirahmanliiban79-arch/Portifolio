import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import styles from "./cv.module.css";

export const metadata: Metadata = {
  title: `CV, ${site.name}`,
  alternates: { canonical: "/cv" },
};

/**
 * The CV as a page, with a way back to the portfolio.
 * public/cv.pdf is this page printed to A4, so print it again after editing the text.
 */
export default function CvPage() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-rule bg-ink print:hidden">
        <div className="mx-auto flex max-w-[56rem] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/#cv"
            className="flex min-h-11 items-center gap-2 font-semibold text-ivory hover:text-gold-light"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 12H4m6-6-6 6 6 6" />
            </svg>
            Back to portfolio
          </Link>
          <a href={site.cvUrl} download="Abdirahman-Liibaan-CV.pdf" className="btn-gold">
            Download PDF
          </a>
        </div>
      </header>
      <main id="main" className="px-3 py-6 sm:px-6 sm:py-12 print:p-0">
        <article className={styles.paper}>
          <h1>Abdirahman Liibaan Muhumed</h1>
          <p className={styles.role}>Backend Developer (Node.js, TypeScript, SQL)</p>
          <p>Mogadishu, Somalia · +252 618 846 384 · <a href="mailto:abdirahmanliiban79@gmail.com">abdirahmanliiban79@gmail.com</a> · <a href="https://github.com/abdirahmanliiban79-arch" target="_blank" rel="noopener noreferrer">github.com/abdirahmanliiban79-arch</a></p>
          <h2>Summary</h2>
          <p>Backend-focused full-stack developer who builds complete systems in Node.js and TypeScript: REST APIs, SQL data models, transactions, authentication, automated tests and deployment to a Linux server. Practical experience comes from my own projects and from Dugsiiye&apos;s full-stack program. Looking for a backend engineering role.</p>
          <h2>Backend projects</h2>
          <h3>Darsi: class management system | 2026</h3>
          <p className={styles.stack}>Node.js, TypeScript, Next.js, PostgreSQL, GitHub Actions, Linux VPS</p>
          <ul>
          <li>Designed a PostgreSQL database in versioned SQL migrations, for students, teachers, quizzes, assignments and files.</li>
          <li>Used transactions and row locks so that an answer can never be saved after a quiz has been submitted and marked.</li>
          <li>Sent live updates to open pages with PostgreSQL LISTEN/NOTIFY and server-sent events.</li>
          <li>Added role-based access, hashed session tokens, sign-in rate limits and security headers.</li>
          <li>Set up a CI/CD pipeline that runs lint and a dependency security check, builds and starts the app, then deploys it to a Linux VPS over SSH. Deployed at <a href="https://darsi.date" target="_blank" rel="noopener noreferrer">darsi.date</a>.</li>
          <li>Wrote health and readiness checks, and 1,000+ automated tests (Vitest).</li>
          </ul>
          <h3>Keydso: business management system for small shops | 2026</h3>
          <p className={styles.stack}>Node.js, Express 5, TypeScript, Prisma, SQLite, React</p>
          <ul>
          <li>Built a REST API for products, stock, sales, purchases, debts, expenses and reports, in English and Somali.</li>
          <li>Stored money as whole cents, and saved each sale, its stock changes and any debt in one transaction.</li>
          <li>Kept stock from going below zero when sales happen at the same time, with a full history of every stock change.</li>
          <li>Kept each business&apos;s data separate, with bcrypt passwords, emailed one-time codes, rate limits and an activity log.</li>
          <li>Covered the business rules, API and data separation with 300+ automated tests (Vitest, Supertest).</li>
          </ul>
          <h3>AI shopping agent: personal project (ongoing)</h3>
          <p className={styles.stack}>OpenRouter, LLMs</p>
          <ul>
          <li>Searches for a product and compares prices to help users find a cheaper option.</li>
          </ul>
          <h2>Technical skills</h2>
          <ul className={styles.plain}>
          <li><b>Backend:</b> Node.js, Express.js, TypeScript, JavaScript, REST APIs, OpenAPI (Swagger), Zod validation</li>
          <li><b>Databases:</b> PostgreSQL, MySQL, SQLite, MongoDB, Prisma ORM; data modelling, transactions, row locks</li>
          <li><b>API security:</b> JWT, session cookies, bcrypt, role-based access, rate limiting, security headers</li>
          <li><b>Testing and delivery:</b> Vitest, Supertest, Git, GitHub Actions CI/CD, Linux VPS (SSH, systemd), Postman</li>
          <li><b>Frontend, mobile and AI:</b> React, Next.js, React Native, Tailwind CSS; Gemini and OpenRouter APIs; Claude Code (AI-assisted coding)</li>
          </ul>
          <h2>Education and training</h2>
          <ul className={styles.plain}>
          <li><b>Dugsiiye</b>, Full-Stack Software Engineer Program · Nov 2025 to present</li>
          <li><b>Jamhuriya University of Science and Technology</b>, Computer &amp; IT (Data Science and AI) · Started Oct 2026, in progress</li>
          </ul>
          <h2>Languages</h2>
          <p>Somali (native), English (intermediate)</p>
        </article>
      </main>
    </>
  );
}
