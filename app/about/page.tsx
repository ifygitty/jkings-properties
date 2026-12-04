import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Camera,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Sun,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about J-KINGS Properties, its real-estate involvement since 2015, business activities, leadership and office locations.",
};

const businessAreas: {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}[] = [
  {
    id: "01",
    title: "Real Estate",
    description:
      "J-KINGS Properties has been involved in real estate since 2015.",
    href: "/#properties",
    icon: Building2,
  },
  {
    id: "02",
    title: "Solar Energy",
    description: "Importation of solar panels and batteries.",
    href: "/#kings-energy",
    icon: Sun,
  },
  {
    id: "03",
    title: "Investment Opportunities",
    description:
      "Establishing online investment opportunities across different affordability levels.",
    href: "/#investment",
    icon: TrendingUp,
  },
  {
    id: "04",
    title: "Empowerment Initiatives",
    description:
      "Strategising empowerment opportunities for the less privileged.",
    href: "/#empowerment",
    icon: HeartHandshake,
  },
];

const statements = [
  { number: "01", title: "Our Mission" },
  { number: "02", title: "Our Vision" },
  { number: "03", title: "Our Core Values" },
];

const offices = [
  {
    name: "Southeast Regional Office",
    city: "Enugu",
    address: [
      "32 Abakiliki Road,",
      "Opposite 9mobile Office,",
      "Grand Mall Plaza, beside Shoprite,",
      "GRA, Enugu.",
    ],
    phone: "+234 908 659 2555",
    phoneHref: "tel:+2349086592555",
  },
  {
    name: "Lagos Office",
    city: "Ikeja, Lagos",
    address: [
      "B26 M Square Plaza,",
      "No. 2 Pepple Street,",
      "Computer Village,",
      "Ikeja, Lagos.",
    ],
    phone: "+234 811 939 2870",
    phoneHref: "tel:+2348119392870",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="about-page">
        <section className="about-hero" aria-labelledby="about-heading">
          <div className="about-hero-decoration" aria-hidden="true">
            <span className="about-hero-orbit about-hero-orbit-one" />
            <span className="about-hero-orbit about-hero-orbit-two" />
            <span className="about-hero-grid" />
          </div>
          <div className="page-shell about-hero-layout">
            <div className="about-hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-mark" />
                About J-KINGS Properties
              </p>
              <h1 id="about-heading">
                More than real estate.
                <span>Building opportunities</span>
                <span className="headline-accent">for the future.</span>
              </h1>
              <p className="about-hero-description">
                Involved in real estate since 2015, J-KINGS Properties also
                imports solar panels and batteries, strategises empowerment
                opportunities for the less privileged, and is establishing
                online investment opportunities across different affordability
                levels.
              </p>
              <div className="about-hero-actions">
                <Link className="button button-primary" href="#our-story">
                  Discover our story
                  <ArrowDown aria-hidden="true" size={17} />
                </Link>
                <Link className="button button-text" href="#what-we-do">
                  What we do
                  <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </div>
            </div>

            <aside className="about-hero-panel" aria-label="Company snapshot">
              <div className="about-panel-heading">
                <span className="about-panel-icon">
                  <Building2 aria-hidden="true" size={18} />
                </span>
                <span>Company snapshot</span>
              </div>
              <p className="about-panel-kicker">Real estate involvement</p>
              <p className="about-panel-year">
                Since <strong>2015</strong>
              </p>
              <div className="about-panel-divider" />
              <p className="about-panel-label">Areas of activity</p>
              <ul className="about-panel-list">
                <li>Real estate</li>
                <li>Solar panel and battery importation</li>
                <li>Empowerment opportunities</li>
                <li>Online investment opportunities</li>
              </ul>
              <span className="about-panel-watermark" aria-hidden="true">
                JK
              </span>
            </aside>
          </div>
          <Link className="about-scroll-cue" href="#our-story">
            <span>Our story</span>
            <ArrowDown aria-hidden="true" size={14} />
          </Link>
        </section>

        <section
          className="about-story section-space"
          id="our-story"
          aria-labelledby="story-heading"
        >
          <div className="page-shell">
            <div className="about-story-layout">
              <div className="section-heading">
                <p className="eyebrow eyebrow-muted">Our story</p>
                <h2 id="story-heading">
                  A foundation in real estate.
                  <span>Room for opportunity.</span>
                </h2>
              </div>
              <div className="about-story-copy">
                <p className="intro-lead">
                  J-KINGS Properties has been involved in real estate since
                  2015.
                </p>
                <p>
                  The company&apos;s stated activities also include the
                  importation of solar panels and batteries, strategising
                  empowerment opportunities for the less privileged, and
                  establishing online investment opportunities across
                  different affordability levels.
                </p>
              </div>
            </div>
            <div className="about-timeline" aria-label="Company history">
              <span className="about-timeline-year">2015</span>
              <span className="about-timeline-line" aria-hidden="true" />
              <p>
                <strong>Involvement in real estate</strong>
                <span>J-KINGS Properties has been involved in real estate since 2015.</span>
              </p>
            </div>
          </div>
        </section>

        <section
          className="about-activities section-space"
          id="what-we-do"
          aria-labelledby="activities-heading"
        >
          <div className="page-shell">
            <div className="section-heading section-heading-centered">
              <p className="eyebrow eyebrow-muted">What we do</p>
              <h2 id="activities-heading">
                Four areas of <span>activity</span>
              </h2>
              <p className="section-intro">
                A concise introduction to the company&apos;s stated business
                activities and initiatives.
              </p>
            </div>
            <div className="about-activities-grid">
              {businessAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <article className="about-activity" key={area.id}>
                    <div className="about-activity-top">
                      <span className="about-activity-number">{area.id}</span>
                      <span className="about-activity-icon">
                        <Icon aria-hidden="true" size={21} strokeWidth={1.7} />
                      </span>
                    </div>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                    <Link
                      className="about-activity-link"
                      href={area.href}
                      aria-label={`Explore ${area.title} on the J-KINGS Properties homepage`}
                    >
                      Explore this area
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="about-leadership section-space"
          aria-labelledby="leadership-heading"
        >
          <div className="page-shell about-leadership-layout">
            <div className="about-ceo-photo-frame">
              <span className="about-ceo-photo-accent" aria-hidden="true" />
              <div className="about-ceo-photo">
                <Image
                  src="/assets/ceo.jpg"
                  alt="Uche JohnKing Nwachukwu, Chief Executive Officer of J-KINGS Properties"
                  fill
                  sizes="(max-width: 720px) 84vw, (max-width: 980px) 42vw, 36vw"
                  className="about-ceo-image"
                />
              </div>
              <span className="about-ceo-photo-caption">
                J-KINGS Properties leadership
              </span>
            </div>
            <div className="about-leadership-copy">
              <p className="eyebrow eyebrow-muted">Leadership</p>
              <h2 id="leadership-heading">
                Meet our Chief Executive Officer
              </h2>
              <div className="about-leader-rule" />
              <h3>Uche JohnKing Nwachukwu</h3>
              <p className="about-leader-role">
                Chief Executive Officer, J-KINGS Properties
              </p>
              <p className="about-leader-note">
                An expanded biography will be added when approved information
                is provided by management.
              </p>
            </div>
          </div>
        </section>

        <section
          className="about-foundations section-space"
          aria-labelledby="foundations-heading"
        >
          <div className="page-shell">
            <div className="about-foundations-heading">
              <div className="section-heading">
                <p className="eyebrow eyebrow-muted">Company foundations</p>
                <h2 id="foundations-heading">
                  Mission, vision
                  <span>and core values.</span>
                </h2>
              </div>
              <p>
                The official statements have not yet been supplied. The
                sections below are reserved for management-approved wording.
              </p>
            </div>
            <div className="about-statements">
              {statements.map((statement) => (
                <article className="about-statement" key={statement.number}>
                  <span className="about-statement-number">
                    {statement.number}
                  </span>
                  <h3>{statement.title}</h3>
                  <p className="about-statement-placeholder">
                    Approved statement to be supplied by management.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="about-company section-space"
          aria-labelledby="company-heading"
        >
          <div className="page-shell about-company-layout">
            <div className="about-company-heading">
              <p className="eyebrow eyebrow-muted">Company information</p>
              <h2 id="company-heading">J-KINGS Properties</h2>
              <p>Company details supplied by management.</p>
            </div>
            <dl className="about-company-facts">
              <div>
                <dt>Company name</dt>
                <dd>J-KINGS Properties</dd>
              </div>
              <div>
                <dt>Company Registration Number</dt>
                <dd>1814877</dd>
              </div>
              <div>
                <dt>Real estate involvement</dt>
                <dd>Since 2015</dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          className="about-offices section-space"
          id="office-locations"
          aria-labelledby="offices-heading"
        >
          <div className="page-shell">
            <div className="section-heading section-heading-centered">
              <p className="eyebrow eyebrow-muted">Visit or call</p>
              <h2 id="offices-heading">
                Our <span>office locations</span>
              </h2>
              <p className="section-intro">
                Contact either office using the details provided by
                management.
              </p>
            </div>
            <div className="about-offices-grid">
              {offices.map((office) => (
                <article className="about-office" key={office.name}>
                  <div className="about-office-heading">
                    <span className="about-office-icon">
                      <MapPin aria-hidden="true" size={20} />
                    </span>
                    <div>
                      <h3>{office.name}</h3>
                      <p>{office.city}</p>
                    </div>
                  </div>
                  <address className="about-office-address">
                    {office.address.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                  <a
                    className="about-office-phone"
                    href={office.phoneHref}
                    aria-label={`Call ${office.name}: ${office.phone}`}
                  >
                    <Phone aria-hidden="true" size={16} />
                    {office.phone}
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="about-connect section-space"
          id="contact-information"
          aria-labelledby="connect-heading"
        >
          <div className="page-shell about-connect-layout">
            <div className="about-connect-copy">
              <p className="eyebrow eyebrow-light">Contact information</p>
              <h2 id="connect-heading">Connect with J-KINGS Properties</h2>
              <p>
                For enquiries, use the company email address or contact either
                office directly.
              </p>
              <a
                className="about-email-link"
                href="mailto:info@jkingsproperties.com"
              >
                <Mail aria-hidden="true" size={18} />
                info@jkingsproperties.com
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
            <div className="about-social-details" aria-label="Social media handles">
              <div>
                <Camera aria-hidden="true" size={19} />
                <p>
                  <strong>Instagram</strong>
                  <span>jkings_properties</span>
                </p>
              </div>
              <div>
                <UsersRound aria-hidden="true" size={19} />
                <p>
                  <strong>Facebook</strong>
                  <span>JKings Properties</span>
                </p>
              </div>
              <p className="about-social-note">
                Social profile links were not supplied.
              </p>
            </div>
          </div>
        </section>

        <section className="about-closing">
          <div className="page-shell about-closing-layout">
            <div>
              <p className="eyebrow eyebrow-muted">Continue exploring</p>
              <h2>
                Learn more about
                <span>J-KINGS Properties.</span>
              </h2>
            </div>
            <div className="about-closing-actions">
              <p>
                Explore the company&apos;s areas of activity or get in touch
                with the team.
              </p>
              <Link className="button button-primary" href="/#offerings">
                Explore the website
                <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
              <a
                className="about-closing-email"
                href="mailto:info@jkingsproperties.com"
              >
                Email J-KINGS Properties
                <ArrowRight aria-hidden="true" size={15} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
