import { siteOrigin } from "@/lib/site";
import type { Metadata } from "next";
import Header from "@/components/Header";
import VisitorAnalytics from "@/components/VisitorAnalytics";
import { PORTAL } from "@/content/data";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: siteOrigin,
  alternates: { canonical: "./" },
  applicationName: "India e-Visa Guide",
  title: {
    default: "India e-Visa Guide · Prepare with peace of mind",
    template: "%s · India e-Visa Guide",
  },
  description:
    "Searchable help for the official India e-Visa form, with sourced field guidance and local photo and passport tools. No personal answers needed.",
  robots: { index: true, follow: true },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div>
            <strong>made with frustration ❤️</strong>
            <p>Independent guide · Not a government service</p>
          </div>
          <div>
            <a href="/privacy/" target="_blank" rel="noreferrer">
              Privacy
            </a>
            <a href={PORTAL} target="_blank" rel="noreferrer">
              Official portal ↗
            </a>
          </div>
        </footer>
        <VisitorAnalytics />
      </body>
    </html>
  );
}
