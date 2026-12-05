"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import {
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: Math.min(index * 0.05, 0.35),
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [active, setActive] = useState<Project | null>(null);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  const visible =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  useEffect(() => {
    if (!active) return;

    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = [
        ...dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((element) => !element.hasAttribute("disabled"));

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previous?.focus();
    };
  }, [active]);

  return (
    <section id="projects" className="scroll-mt-24 bg-charcoal py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Our Work"
          subtitle="Drag the slider in any project to compare before and after."
          align="center"
          className="mb-8 sm:mb-10"
        />

        <div
          className="mb-8 flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter projects"
        >
          {projectCategories.map((category) => {
            const selected = filter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                className={`min-h-11 rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal ${
                  selected
                    ? "bg-gold text-charcoal"
                    : "border border-white/15 text-silver hover:border-gold/50 hover:text-white"
                }`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3">
          {visible.map((project, index) => (
            <motion.button
              key={project.id}
              type="button"
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:mb-5"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
              onClick={() => setActive(project)}
            >
              <span className="relative block bg-surface">
                {!loaded[project.id] ? (
                  <span className="absolute inset-0 animate-pulse bg-white/5" />
                ) : null}
                <Image
                  src={project.afterImage}
                  alt={`${project.title} after renovation`}
                  width={project.width}
                  height={project.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`h-auto w-full transition-opacity duration-300 ${loaded[project.id] ? "opacity-100" : "opacity-0"}`}
                  onLoad={() =>
                    setLoaded((current) => ({ ...current, [project.id]: true }))
                  }
                />
              </span>
              <span className="absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-charcoal via-charcoal/55 to-transparent p-5 opacity-100 transition duration-300 sm:bg-charcoal/75 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
                  {project.category}
                </span>
                <span className="mt-1 font-display text-xl text-white">
                  {project.title}
                </span>
              </span>
            </motion.button>
          ))}
        </div>
      </Container>

      {active ? (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-charcoal/80 p-3 sm:items-center sm:p-6">
          <button
            type="button"
            aria-label="Close project details"
            className="absolute inset-0"
            onClick={() => setActive(null)}
          />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/10 bg-surface p-4 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
                  {active.category}
                </p>
                <h3
                  id={titleId}
                  className="mt-1 font-display text-2xl text-white sm:text-3xl"
                >
                  {active.title}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-white/15 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                onClick={() => setActive(null)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <BeforeAfterSlider
              beforeSrc={active.beforeImage}
              afterSrc={active.afterImage}
              beforeAlt={`${active.title} before renovation`}
              afterAlt={`${active.title} after renovation`}
              width={active.width}
              height={active.height}
            />

            <p className="mt-4 text-sm leading-relaxed text-silver sm:text-base">
              {active.description}
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
