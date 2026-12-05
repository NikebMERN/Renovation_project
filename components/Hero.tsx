"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function SunRays() {
  const rays = Array.from({ length: 16 }, (_, index) => index);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <motion.svg
        viewBox="0 0 600 600"
        className="h-[min(90vw,42rem)] w-[min(90vw,42rem)] text-gold/25"
        animate={{ rotate: 360 }}
        transition={{ duration: 80, ease: "linear", repeat: Infinity }}
      >
        {rays.map((ray) => {
          const angle = (360 / rays.length) * ray;
          return (
            <g key={ray} transform={`rotate(${angle} 300 300)`}>
              <path
                d="M300 70 L308 210 L292 210 Z"
                fill="currentColor"
                opacity={0.55}
              />
            </g>
          );
        })}
        <circle
          cx="300"
          cy="300"
          r="34"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.7"
        />
        <circle cx="300" cy="300" r="10" fill="currentColor" opacity="0.85" />
        {/* Simplified hammer motif at center */}
        <path
          d="M286 292 h28 v6 h-10 v28 h-8 v-28 h-10 z"
          fill="currentColor"
          opacity="0.9"
        />
        <path
          d="M292 278 h16 l4 14 h-24 z"
          fill="currentColor"
          opacity="0.9"
        />
      </motion.svg>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] scroll-mt-24 items-center overflow-hidden bg-charcoal sm:min-h-[calc(100svh-4.5rem)]"
    >
      <SunRays />

      <Container className="relative z-10 py-20 sm:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.h1
            className="font-display text-4xl font-semibold tracking-tight text-gold-gradient sm:text-6xl lg:text-7xl"
            custom={0.1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            We Do It All.
          </motion.h1>

          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-silver sm:text-lg"
            custom={0.25}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            Remodeling, repairs, and renovations done right.
          </motion.p>

          <motion.div
            className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
            custom={0.4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <Button href="#contact" size="lg">
              Get a Free Quote
            </Button>
            <Button href="#projects" variant="secondary" size="lg">
              View Our Work
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
