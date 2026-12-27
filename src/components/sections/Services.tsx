import { Reveal } from "@/components/ui/Reveal";
import { Container, Heading } from "@/components/ui/Section";
import { services } from "@/data/services";

/** The one light section: gold ground with dark text, to break up the page. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-gold py-24 text-ink lg:py-32">
      <Container>
        <Heading id="services-title" title="What I can build for you" />
        <dl className="mt-14 border-t border-ink/30 lg:mt-20">
          {services.map((service) => (
            <Reveal key={service.id} className="border-b border-ink/30">
              <div className="grid gap-3 py-8 lg:grid-cols-2 lg:items-baseline lg:gap-16 lg:py-10">
                <dt className="display text-3xl leading-tight sm:text-4xl lg:text-5xl">
                  {service.title}
                </dt>
                <dd className="max-w-xl text-lg leading-relaxed">{service.body}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
