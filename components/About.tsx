"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Clock, Sparkles } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { aboutStats, aboutStory, trustItems } from "@/data/about";

const trustIcons = {
  licensed: BadgeCheck,
  reliable: Clock,
  quality: Sparkles,
} as const;

function Stat({
  label,
  value,
  active,
}: {
  label: string;
  value: number;
  active: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const frame = requestAnimationFrame(() => setDisplay(value));
      return () => cancelAnimationFrame(frame);
    }

    const start = performance.now();
    const duration = 1100;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return (
    <div className="rounded-lg border border-white/10 bg-surface px-4 py-6 text-center">
      <p className="font-display text-4xl text-gold sm:text-5xl">{display}</p>
      <p className="mt-2 text-sm text-silver">{label}</p>
    </div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(true);
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="scroll-mt-24 bg-charcoal py-20 sm:py-28"
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeading title="About" />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-silver sm:text-lg">
              {aboutStory.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <div className="grid gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {aboutStats.map((stat) => (
                <Stat
                  key={stat.id}
                  label={stat.label}
                  value={stat.value}
                  active={active}
                />
              ))}
            </div>
            <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {trustItems.map((item) => {
                const Icon = trustIcons[item.id];
                return (
                  <li
                    key={item.id}
                    className="flex items-center gap-3 rounded-lg border border-white/10 bg-surface px-4 py-3"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <span className="font-medium text-white">{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
