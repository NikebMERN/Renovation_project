"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/data/services";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: Math.min(index * 0.04, 0.4),
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-charcoal py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="We Do It All..."
          subtitle="From remodels to repairs — craftsmanship across every corner of your home."
          align="center"
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.id}
                className="group rounded-lg border border-white/10 bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_0_28px_rgba(245,196,0,0.18)]"
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={cardVariants}
              >
                <Icon
                  className="mb-4 h-7 w-7 text-gold transition group-hover:scale-110"
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg font-semibold text-white">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-silver">
                  {service.description}
                </p>
              </motion.article>
            );
          })}

          <motion.article
            className="group flex flex-col rounded-lg border border-gold/40 bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_0_28px_rgba(245,196,0,0.22)] sm:col-span-2 lg:col-span-1"
            custom={services.length}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={cardVariants}
          >
            <Plus
              className="mb-4 h-7 w-7 text-gold transition group-hover:scale-110"
              aria-hidden="true"
            />
            <h3 className="font-display text-lg font-semibold text-white">
              And More
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-silver">
              Need something else? Tell us what your home needs next.
            </p>
            <div className="mt-5">
              <Button href="#contact" size="sm" className="w-full sm:w-auto">
                Contact Us
              </Button>
            </div>
          </motion.article>
        </div>
      </Container>
    </section>
  );
}
