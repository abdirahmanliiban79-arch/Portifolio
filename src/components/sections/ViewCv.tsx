import Link from "next/link";
import { Container, Heading } from "@/components/ui/Section";
import { site } from "@/data/site";

export function ViewCv() {
  return (
    <section
      id="cv"
      aria-labelledby="cv-title"
      className="overflow-hidden border-t border-rule bg-ink-raised pt-24 lg:pt-32"
    >
      <Container className="grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:pb-32">
          <Heading
            id="cv-title"
            title="My CV, on one page"
            lead="Projects, technical skills, education and languages."
          />
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/cv" className="btn-gold">
              Open full CV
            </Link>
            <a href={site.cvUrl} download="Abdirahman-Liibaan-CV.pdf" className="btn-line">
              Download PDF
            </a>
          </div>
        </div>
        {/* The page rises out of the section edge; the full document opens on click */}
        <Link
          href="/cv"
          aria-label="Open full CV"
          className="group block max-h-[26rem] sm:max-h-[36rem] lg:col-span-7 lg:max-h-[40rem]"
        >
          <img
            src="/cv-preview.jpg"
            alt=""
            width={1131}
            height={1600}
            loading="lazy"
            decoding="async"
            className="w-full rounded-t-lg shadow-[0_0_70px_rgb(219_165_69/0.16)] transition-transform duration-500 ease-out-expo group-hover:-translate-y-2"
          />
        </Link>
      </Container>
    </section>
  );
}
