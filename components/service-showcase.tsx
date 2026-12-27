"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, Star } from "lucide-react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

type ServiceSlide = {
  id: string;
  title: string;
  image: string;
  banner: string;
  alt: string;
  labels: [string, string];
  highlight: string;
  caption: string;
};

const slides: ServiceSlide[] = [
  {
    id: "estates",
    title: "Estate services",
    image: "/assets/skraperhero.jpg",
    banner: "/assets/propertybannerhero.jpeg",
    alt: "Modern city buildings representing estate services",
    labels: ["Estate development", "Property opportunities"],
    highlight: "Explore estate opportunities",
    caption: "Estates",
  },
  {
    id: "empowerment",
    title: "Empowerment",
    image: "/assets/empowermenthero.jpg",
    banner: "/assets/empowermentbannerhero.jpg",
    alt: "People joining hands in a team gesture",
    labels: ["Empowering individuals", "Creating opportunities"],
    highlight: "A focus on opportunity",
    caption: "Empowerment",
  },
  {
    id: "investment",
    title: "Investment",
    image: "/assets/investmenthero.png",
    banner: "/assets/investmentbannerhero.jpeg",
    alt: "Hands protecting a growing plant above coins",
    labels: ["Investment opportunities", "Building long-term value"],
    highlight: "Explore investment information",
    caption: "Investment",
  },
  {
    id: "kings-energy",
    title: "KINGS-ENERGY",
    image: "/assets/energyhero.jpeg",
    banner: "/assets/energybannerhero.jpeg",
    alt: "Solar panels with a technician inspecting the installation",
    labels: ["Solar energy solutions", "Explore energy options"],
    highlight: "Solar and energy solutions",
    caption: "KINGS-ENERGY",
  },
];

export function ServiceShowcase({ children }: { children: ReactNode }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, 6_000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const showSlide = (index: number) => {
    setActiveIndex((index + slides.length) % slides.length);
  };
  const activeSlide = slides[activeIndex];

  const showcase = (
    <div
      aria-label="J-KINGS Properties service showcase"
      className="showcase"
      onBlur={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setPaused(false);
        }
      }}
      onFocus={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
    >
      <div className="showcase-frame">
        <div className="showcase-image-stack">
          {slides.map((slide, index) => (
            <div
              aria-hidden={activeIndex !== index}
              className={
                activeIndex === index
                  ? "showcase-image is-current"
                  : "showcase-image"
              }
              key={slide.id}
            >
              <Image
                alt={slide.alt}
                className="showcase-photo"
                fill
                loading="eager"
                priority={index === 0}
                sizes="(max-width: 760px) 86vw, (max-width: 1120px) 48vw, 42vw"
                src={slide.image}
              />
            </div>
          ))}
        </div>
        <div className="showcase-wash" aria-hidden="true" />
        <div className="showcase-topline">
          <span className="showcase-index">0{activeIndex + 1}</span>
          <span className="showcase-divider" />
          <span key={activeSlide.id} className="showcase-service-label">
            {activeSlide.title}
          </span>
        </div>

        <div
          aria-label="Decorative five star motif, not a customer rating"
          className="star-motif"
          key={`stars-${activeSlide.id}`}
        >
          <span>
            {Array.from({ length: 5 }, (_, index) => (
              <Star aria-hidden="true" fill="currentColor" key={index} size={12} />
            ))}
          </span>
          <small>J-KINGS focus</small>
        </div>

        <div className="showcase-caption" key={`caption-${activeSlide.id}`}>
          <span>Our areas of focus</span>
          <strong>{activeSlide.caption}</strong>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="floating-label floating-label-one"
        key={`label-one-${activeSlide.id}`}
      >
        <span className="floating-check">
          <Check size={14} strokeWidth={2.5} />
        </span>
        <span>{activeSlide.labels[0]}</span>
      </div>
      <div
        aria-hidden="true"
        className="floating-label floating-label-two"
        key={`label-two-${activeSlide.id}`}
      >
        <span className="floating-check">
          <Check size={14} strokeWidth={2.5} />
        </span>
        <span>{activeSlide.labels[1]}</span>
      </div>
      <div className="showcase-highlight" key={`highlight-${activeSlide.id}`}>
        <span className="highlight-dot" />
        <div>
          <small>J-KINGS Properties</small>
          <strong>{activeSlide.highlight}</strong>
        </div>
      </div>

      <div className="showcase-controls">
        <div className="showcase-dots" aria-label="Choose a service image">
          {slides.map((slide, index) => (
            <button
              aria-label={`Show ${slide.title} image`}
              aria-pressed={activeIndex === index}
              className={activeIndex === index ? "showcase-dot is-active" : "showcase-dot"}
              key={slide.id}
              onClick={() => showSlide(index)}
              type="button"
            />
          ))}
        </div>
        <div className="showcase-arrows">
          <button
            aria-label="Previous service image"
            className="showcase-arrow"
            onClick={() => showSlide(activeIndex - 1)}
            type="button"
          >
            <ArrowLeft aria-hidden="true" size={17} />
          </button>
          <button
            aria-label="Next service image"
            className="showcase-arrow showcase-arrow-dark"
            onClick={() => showSlide(activeIndex + 1)}
            type="button"
          >
            <ArrowRight aria-hidden="true" size={17} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="hero-background" aria-hidden="true">
        {slides.map((slide, index) => (
          <div
            className={activeIndex === index ? "hero-banner is-current" : "hero-banner"}
            key={slide.id}
          >
            <Image
              alt=""
              className="hero-banner-photo"
              fill
              loading="eager"
              priority={index === 0}
              quality={90}
              sizes="(max-width: 720px) 200vw, 100vw"
              src={slide.banner}
            />
          </div>
        ))}
        <span className="hero-orbit hero-orbit-one" />
        <span className="hero-orbit hero-orbit-two" />
        <span className="hero-grid" />
      </div>
      <div className="page-shell hero-layout">
        {children}
        {showcase}
      </div>
    </>
  );
}
