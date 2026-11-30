"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { slides } from "@/data/site";

export function HomeHero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[active];

  return (
    <section className="hero" aria-label="Featured tattoo studio work">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.image}
          className="hero-image"
          initial={{ opacity: 0, scale: 1.035 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Image src={slide.image} alt="" fill priority sizes="100vw" />
        </motion.div>
      </AnimatePresence>
      <div className="hero-shade" />
      <motion.div
        className="hero-copy"
        key={slide.title}
        initial={{ opacity: 0, x: 35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <p>{slide.eyebrow}</p>
        <h1>
          {slide.title}
          <span>{slide.subtitle}</span>
        </h1>
      </motion.div>
      <div className="hero-dots" aria-label="Choose slide">
        {slides.map((item, index) => (
          <button
            type="button"
            key={item.image}
            className={index === active ? "active" : undefined}
            aria-label={`Show slide ${index + 1}`}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </section>
  );
}
