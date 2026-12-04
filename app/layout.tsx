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
