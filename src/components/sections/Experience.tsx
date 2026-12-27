import { Reveal } from "@/components/ui/Reveal";
import { Container, Heading } from "@/components/ui/Section";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-t border-rule py-24 lg:py-32"
    >
      <Container>
        <Heading id="experience-title" title="Experience and training" />
        <ol className="mt-14 lg:mt-20">
          {experience.map((entry) => (
            <li key={entry.id} className="border-t border-rule">
              <Reveal className="grid gap-x-12 gap-y-2 py-9 lg:grid-cols-12">
                <p className="text-lg text-gold-bright lg:col-span-3 lg:pt-1.5">{entry.period}</p>
                <div className="lg:col-span-5">
                  <h3 className="display text-3xl leading-tight tracking-[-0.015em]">{entry.title}</h3>
                  <p className="mt-1.5 text-lg text-secondary">{entry.org}</p>
                </div>
                <p className="mt-2 leading-relaxed text-muted lg:col-span-4 lg:pt-1.5">
                  {entry.summary}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
