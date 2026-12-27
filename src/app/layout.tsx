import type { Metadata, Viewport } from "next";
import { Figtree, Geist_Mono, Newsreader } from "next/font/google";
import { site } from "@/data/site";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const display = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const sans = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

/** Only used inside the agent terminal demo. */
const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const title = `${site.name}, ${site.role}`;

const description =
  "Full-stack software engineer in Mogadishu building web and mobile apps, APIs and databases with TypeScript, Next.js, React Native, Node.js and PostgreSQL. Available for full-time roles and freelance projects.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: site.url,
  image: `${site.url}${site.profileImage}`,
  sameAs: site.socials.map((social) => social.href),
  knowsAbout: ["Next.js", "React", "React Native", "TypeScript", "Node.js", "PostgreSQL", "REST APIs"],
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  title,
  description,
  keywords: [
    site.name,
    "Full-Stack Software Engineer",
    "Backend Developer",
    "Freelance Web Developer",
    "Next.js Developer",
    "React Native Developer",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "REST APIs",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title,
    description,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e0c09",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}
    >
      <body className="min-h-dvh bg-ink font-sans text-ivory">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
