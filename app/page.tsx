import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Landmark,
  Leaf,
} from "lucide-react";
import { InitialLoader } from "@/components/initial-loader";
import { OfferingsReveal } from "@/components/offerings-reveal";
import { ServiceShowcase } from "@/components/service-showcase";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

type Offering = {
  id: string;
  title: string;
  description: string;
  image: string;
  number: string;
};

const offerings: Offering[] = [
  {
    id: "properties",
    title: "Properties",
    description:
      "Explore individual property opportunities from J-KINGS Properties.",
    image: "/assets/properties.jpeg",
    number: "01",
  },
  {
    id: "estates",
    title: "Estates",
    description:
      "Learn about estate developments and the places taking shape around them.",
    image: "/assets/estates.jpeg",
    number: "02",
  },
  {
    id: "investment",
    title: "Investment",
    description:
      "Find management-approved information about investment opportunities.",
    image: "/assets/investment.jpg",
    number: "03",
  },
  {
    id: "empowerment",
    title: "Empowerment",
    description:
      "Discover J-KINGS Properties empowerment initiatives as details are confirmed.",
    image: "/assets/empowerment.jpeg",
    number: "04",
  },
  {
    id: "kings-energy",
    title: "KINGS-ENERGY",
    description:
      "Explore solar and energy solutions from the KINGS-ENERGY offering.",
    image: "/assets/kingsenergy.jpg",
    number: "05",
  },
];

const values = [
  {
    title: "Mission",
    text: "Management-approved mission statement pending.",
  },
  {
    title: "Vision",
    text: "Management-approved vision statement pending.",
  },
  {
    title: "Core values",
    text: "Management-approved core values pending.",
  },
];

const focusPoints = [
  "One clear introduction to the J-KINGS Properties offerings",
  "Separate spaces for property listings and estate developments",
  "Information shaped around management-approved details",
];

export default function Home() {
  return (
    <>
      <InitialLoader />
      <SiteHeader />
      <main id="top">
        <section className="hero-section" aria-labelledby="hero-heading">
          <svg aria-hidden="true" className="hero-clip-definition" width="0" height="0">
            <defs>
              <clipPath id="hero-silhouette" clipPathUnits="objectBoundingBox">
                <path d="M0 0 H1 V.88 Q1 .9 .98 .9 H.43 C.34 .9 .37 1 .29 1 H.02 Q0 1 0 .98 Z" />
              </clipPath>
              <clipPath id="hero-silhouette-mobile" clipPathUnits="objectBoundingBox">
                <path d="M0 0 H1 V.83 Q1 .85 .98 .85 H.42 C.33 .85 .36 1 .27 1 H.02 Q0 1 0 .98 Z" />
              </clipPath>
            </defs>
          </svg>
          <ServiceShowcase>
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-mark" />
                J-KINGS Properties
              </p>
              <h1 id="hero-heading">
                Real Estate Made Easy &
                <span> Transparent.</span>
                {/* <span className="headline-accent"> Empowering futures.</span> */}
              </h1>
              {/* <p className="hero-description">
                Explore properties, estates, investment, empowerment and
                KINGS-ENERGY solar solutions from J-KINGS Properties.
              </p> */}
              <div className="hero-actions">
                <Link className="button button-primary" href="#offerings">
                  Explore our offerings
                  <ArrowUpRight aria-hidden="true" size={18} />
                </Link>
              </div>
            </div>
          </ServiceShowcase>
          <div className="hero-bottom">
            <div className="hero-proof">
              <span className="proof-icon">
                <Compass aria-hidden="true" size={17} />
              </span>
              <p>
                <strong>Five areas of focus</strong>
                {/* <span>One J-KINGS Properties introduction</span> */}
              </p>
            </div>
            <Link className="button button-text" href="#contact">
              Contact J-KINGS
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
          <Link className="scroll-cue" href="#about" aria-label="Scroll to About">
            <span>Discover J-KINGS</span>
            <ArrowDown aria-hidden="true" size={15} />
          </Link>
        </section>

        <section className="intro-section section-space" id="about">
          <div className="page-shell intro-layout">
            <div className="section-heading">
              <p className="eyebrow eyebrow-muted">A broader view</p>
              <h2>
                One company.
                <br />
                <span>Connected possibilities.</span>
              </h2>
            </div>
            <div className="intro-copy">
              <p className="intro-lead">
                J-KINGS Properties brings together five areas of focus:
                Properties, Estates, Investment, Empowerment and KINGS-ENERGY.
              </p>
              <p>
                This website is being organized to help visitors understand
                each offering and find the information relevant to them.
                Company history, approved statements and current business
                details will be added when confirmed by management.
              </p>
              <Link className="inline-link" href="#offerings">
                Meet the offerings
                <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </div>
          </div>
        </section>

        <section
          className="offerings-section section-space"
          id="offerings"
          aria-labelledby="offerings-heading"
        >
          <div className="page-shell">
            <div className="section-heading section-heading-centered">
              <p className="eyebrow eyebrow-muted">What we bring together</p>
              <h2 id="offerings-heading">
                Explore the <span>J-KINGS</span> offerings
              </h2>
              <p className="section-intro">
                Five distinct areas, presented under the J-KINGS Properties
                identity.
              </p>
            </div>

            <OfferingsReveal>
              {offerings.map((offering) => (
                <article
                  className="offering-card"
                  id={offering.id}
                  key={offering.id}
                >
                  <div className="offering-image">
                    <Image
                      alt=""
                      src={offering.image}
                      fill
                      sizes="(max-width: 720px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="offering-photo"
                    />
                    <span className="offering-number">{offering.number}</span>
                  </div>
                  <div className="offering-content">
                    <h3>{offering.title}</h3>
                    <p>{offering.description}</p>
                    <Link
                      className="offering-link"
                      href="#contact"
                      aria-label={`Ask J-KINGS Properties about ${offering.title}`}
                    >
                      Ask us about this
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </OfferingsReveal>
          </div>
        </section>

        <section className="values-section section-space" aria-labelledby="values-heading">
          <div className="page-shell values-layout">
            <div className="values-intro">
              <p className="eyebrow eyebrow-light">The foundation</p>
              <h2 id="values-heading">
                What guides
                <br />
                <span>J-KINGS Properties</span>
              </h2>
              <p>
                These statements are reserved for the company&apos;s approved
                mission, vision and values.
              </p>
            </div>
            <div className="values-list">
              {values.map((value, index) => (
                <article className="value-row" key={value.title}>
                  <span className="value-index">0{index + 1}</span>
                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                  </div>
                  <span className="value-pending">Pending approval</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="approach-section section-space">
          <div className="page-shell approach-layout">
            <div className="section-heading">
              <p className="eyebrow eyebrow-muted">A clear way to explore</p>
              <h2>
                Why explore
                <br />
                <span>J-KINGS Properties?</span>
              </h2>
            </div>
            <div className="approach-content">
              <p className="intro-lead">
                Start with the area that matters to you.
              </p>
              <ul className="focus-list">
                {focusPoints.map((point) => (
                  <li key={point}>
                    <span className="focus-check" aria-hidden="true">
                      <Leaf size={15} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <p className="approach-note">
                Specific company claims and service details will be published
                after management review.
              </p>
            </div>
          </div>
        </section>

        <section className="estate-intro-section" aria-labelledby="estate-heading">
          <div className="page-shell estate-intro-card">
            <div className="estate-orb" aria-hidden="true" />
            <div className="estate-intro-copy">
              <p className="eyebrow eyebrow-light">A J-KINGS focus</p>
              <h2 id="estate-heading">
                Estate development,
                <br />
                <span>introduced with care.</span>
              </h2>
              <p>
                Verified project information will be presented here when
                management confirms the details. This introduction is not a
                property listing.
              </p>
              <Link className="button button-light" href="#estates">
                Explore Estates
                <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
            </div>
            <div className="estate-mark" aria-hidden="true">
              <Landmark size={112} strokeWidth={0.75} />
              <span>ESTATES</span>
            </div>
          </div>
        </section>

        <section className="contact-cta-section section-space" id="contact">
          <div className="page-shell contact-cta">
            <div>
              <p className="eyebrow eyebrow-muted">Start a conversation</p>
              <h2>
                Find your next step
                <br />
                <span>with J-KINGS Properties.</span>
              </h2>
            </div>
            <div className="contact-cta-action">
              <p>
                For enquiries, email J-KINGS Properties or call one of our
                offices.
              </p>
              <a
                className="button button-primary"
                href="mailto:info@jkingsproperties.com"
              >
                Email J-KINGS Properties
                <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
