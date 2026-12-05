"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { reviewUrl, testimonials } from "@/data/testimonials";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const review = testimonials[index];
  const total = testimonials.length;

  const go = (direction: -1 | 1) => {
    setIndex((current) => (current + direction + total) % total);
  };

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-charcoal py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          title="What Clients Say"
          align="center"
          className="mb-10 sm:mb-14"
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <motion.div
            className="flex flex-col rounded-xl border border-white/10 bg-surface p-6 sm:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3 }}
              >
                <span
                  aria-hidden="true"
                  className="font-display text-6xl leading-none text-gold"
                >
                  “
                </span>
                <p className="mt-2 text-lg leading-relaxed text-white sm:text-xl">
                  {review.quote}
                </p>
                <div
                  className="mt-5 flex gap-1"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, star) => (
                    <Star
                      key={star}
                      className={`h-4 w-4 ${star < review.rating ? "fill-gold text-gold" : "text-silver"}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <footer className="mt-4 text-sm font-medium text-silver">
                  {review.name}
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous review"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  onClick={() => go(-1)}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next review"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  onClick={() => go(1)}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <div className="flex gap-2" role="tablist" aria-label="Reviews">
                {testimonials.map((item, itemIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={itemIndex === index}
                    aria-label={`Show review from ${item.name}`}
                    className={`h-2.5 w-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      itemIndex === index ? "bg-gold" : "bg-white/25"
                    }`}
                    onClick={() => setIndex(itemIndex)}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          <motion.aside
            className="flex flex-col justify-between rounded-xl border border-gold/40 bg-surface p-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div>
              <h3 className="font-display text-2xl text-white">
                Share Your Experience
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-silver">
                Finished a project with us? A short review helps the next
                homeowner find reliable work.
              </p>
            </div>
            <Button
              href={reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full"
            >
              Leave a Review
            </Button>
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}
