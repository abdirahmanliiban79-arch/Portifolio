import { Container } from "@/components/ui/Section";
import { site } from "@/data/site";

const [firstName, lastName] = site.name.split(" ");

/** Lines animate with CSS so the largest text never waits for JavaScript. */
function Line({ delay, children }: { delay: number; children: string }) {
  return (
    <span className="-mt-[0.2em] -mb-[0.12em] block overflow-hidden pt-[0.2em] pb-[0.16em]">
      <span className="rise block" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}

export function Hero() {
  return (
    <section aria-label="Introduction" className="relative overflow-hidden pt-16">
      <div className="appear lg:absolute lg:top-16 lg:right-0 lg:bottom-0 lg:w-[56%]">
        <img
          src={site.profileImage}
          alt={`Portrait of ${site.name}`}
          width={960}
          height={1280}
          fetchPriority="high"
          decoding="async"
          className="portrait aspect-[1/1] w-full object-cover object-[50%_85%] sm:aspect-[4/3] sm:object-[50%_60%] lg:aspect-auto lg:h-full lg:object-[50%_70%]"
        />
      </div>
      <Container className="relative -mt-16 pb-20 lg:mt-0 lg:flex lg:min-h-[calc(100svh-4rem)] lg:flex-col lg:justify-end lg:pt-16 lg:pb-20">
        <h1 className="display text-[clamp(3.6rem,9.2vw,9rem)] leading-[0.9] tracking-[-0.045em] text-gold-bright">
          <Line delay={80}>{firstName}</Line>
          <Line delay={200}>{lastName}</Line>
        </h1>
        <p className="mt-9 max-w-[34rem] text-xl leading-relaxed text-balance text-ivory sm:text-2xl sm:leading-relaxed">
          {site.headline}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#work" className="btn-gold">
            See my work
          </a>
          <a href="#cv" className="btn-line bg-ink/70">
            View CV
          </a>
        </div>
      </Container>
    </section>
  );
}
