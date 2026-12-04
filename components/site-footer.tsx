import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const footerNavigation = [
  { label: "About", href: "/about" },
  { label: "Properties", href: "/#properties" },
  { label: "Estates", href: "/#estates" },
  { label: "Investment", href: "/#investment" },
  { label: "Empowerment", href: "/#empowerment" },
  { label: "KINGS-ENERGY", href: "/#kings-energy" },
  { label: "Contact", href: "/#contact" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-main">
        <div className="footer-brand">
          <Link href="/" aria-label="J-KINGS Properties home">
            <Image
              src="/assets/jkplogo.png"
              alt="J-KINGS Properties"
              width={1920}
              height={1351}
              className="footer-logo"
            />
          </Link>
          <p>
            Properties, Estates, Investment, Empowerment and KINGS-ENERGY.
          </p>
        </div>
        <div className="footer-navigation">
          <p className="footer-label">Explore</p>
          <div className="footer-link-grid">
            {footerNavigation.map((item) => (
              <Link href={item.href} key={item.label}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="footer-contact">
          <p className="footer-label">Contact</p>
          <p>Email J-KINGS Properties for enquiries.</p>
          <a
            className="footer-email"
            href="mailto:info@jkingsproperties.com"
          >
            info@jkingsproperties.com
          </a>
          <Link className="inline-link footer-contact-link" href="/#contact">
            Contact section
            <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
      <div className="page-shell footer-bottom">
        <span>J-KINGS Properties</span>
        <span>© J-KINGS Properties</span>
      </div>
    </footer>
  );
}
