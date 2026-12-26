import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "J-KINGS Properties",
    template: "%s | J-KINGS Properties",
  },
  description:
    "Explore Properties, Estates, Investment, Empowerment and KINGS-ENERGY from J-KINGS Properties.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${manrope.variable} ${inter.variable}`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}







{/* <section className="hero-section" aria-labelledby="hero-heading">
          <div className="hero-background" aria-hidden="true">
            <span className="hero-orbit hero-orbit-one" />
            <span className="hero-orbit hero-orbit-two" />
            <span className="hero-grid" />
          </div>
          <div className="page-shell hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-mark" />
                J-KINGS Properties
              </p>
              <h1 id="hero-heading">
                Building opportunities.
                <span> Creating value.</span>
                <span className="headline-accent"> Empowering futures.</span>
              </h1>
              <p className="hero-description">
                Explore properties, estates, investment, empowerment and
                KINGS-ENERGY solar solutions from J-KINGS Properties.
              </p>
              <div className="hero-actions">
                <Link className="button button-primary" href="#offerings">
                  Explore our offerings
                  <ArrowUpRight aria-hidden="true" size={18} />
                </Link>
                <Link className="button button-text" href="#contact">
                  Contact J-KINGS
                  <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </div>
              <div className="hero-proof">
                <span className="proof-icon">
                  <Compass aria-hidden="true" size={17} />
                </span>
                <p>
                  <strong>Five areas of focus</strong>
                  <span>One J-KINGS Properties introduction</span>
                </p>
              </div>
            </div>
            <ServiceShowcase />
          </div>
          <Link className="scroll-cue" href="#about" aria-label="Scroll to About">
            <span>Discover J-KINGS</span>
            <ArrowDown aria-hidden="true" size={15} />
          </Link>
        </section> */}