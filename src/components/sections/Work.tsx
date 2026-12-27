"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Section";
import { project } from "@/data/project";

export function Work() {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);

  return (
    <section id="work" aria-labelledby="work-title" className="overflow-hidden py-24 lg:py-36">
      <Container>
        <div className="grid gap-x-16 gap-y-7 lg:grid-cols-2 lg:items-end">
          <h2
            id="work-title"
            className="display text-[clamp(5rem,15vw,13rem)] leading-[0.8] tracking-[-0.05em]"
          >
            {project.name}
          </h2>
          <div className="lg:pb-2">
            <p className="max-w-xl text-lg leading-relaxed text-secondary sm:text-xl sm:leading-relaxed">
              {project.summary}
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-4 inline-block py-2 text-lg font-semibold"
            >
              {project.urlLabel}
            </a>
          </div>
        </div>

        <motion.div ref={frameRef} style={reduce ? undefined : { scale }} className="mt-14 lg:mt-20">
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-2xl object-cover object-[12%_0%] sm:aspect-[256/95] lg:rounded-3xl"
          />
        </motion.div>

        <dl className="mt-16 grid gap-x-16 gap-y-12 sm:grid-cols-2 lg:mt-24">
          {project.details.map((detail) => (
            <Reveal key={detail.title}>
              <dt className="display text-[1.75rem] leading-tight tracking-[-0.015em] sm:text-3xl">
                {detail.title}
              </dt>
              <dd className="mt-3 max-w-prose leading-relaxed text-muted sm:text-lg sm:leading-relaxed">
                {detail.body}
              </dd>
            </Reveal>
          ))}
        </dl>

        <p className="mt-14 max-w-3xl text-lg leading-relaxed text-secondary">
          {project.testing} Built with {project.stack.slice(0, -1).join(", ")} and{" "}
          {project.stack.at(-1)}.
        </p>
      </Container>
    </section>
  );
}
