import Link from "next/link";
import { ArrowUpRight, Menu, Phone } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

const desktopLinks = [
  ["Destinations", "/destinations"],
  ["Experiences", "/tour-packages"],
  ["Stay", "/accommodation"],
  ["About", "/about"],
];

const menuLinks = [
  ["Home", "/"],
  ["Destinations", "/destinations"],
  ["Tour packages & experiences", "/tour-packages"],
  ["Gallery", "/#gallery"],
  ["Accommodation", "/accommodation"],
  ["Transport & car hire", "/transport"],
  ["Airport transfers", "/airport-transfers"],
  ["Safari adventures", "/safari"],
  ["Corporate & group travel", "/corporate-travel"],
  ["International holidays", "/international-holidays"],
  ["Custom travel", "/custom-travel"],
  ["About Esperanza", "/about"],
  ["Contact", "/contact"],
];

export default async function Header() {
  const db = await createClient();
  const { data } = await db
    .from("site_settings")
    .select("value")
    .eq("key", "branding")
    .maybeSingle();

  const logo = (data?.value as { logo_url?: string | null } | null)?.logo_url;

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/" aria-label="Esperanza Tourism home" className="site-brand">
          <img
            src={logo || "/esperanza-tourism-logo.svg"}
            alt="Esperanza Tourism"
            className="site-brand-logo"
          />
        </Link>

        <nav aria-label="Main navigation" className="site-desktop-nav">
          {desktopLinks.map(([label, href]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>

        <div className="site-header-actions">
          <Link href="/booking" className="header-book-link">
            Plan your journey <ArrowUpRight size={15} />
          </Link>
          <a href="tel:+254724253280" aria-label="Call Esperanza Tourism" className="header-icon-button">
            <Phone size={17} />
          </a>
          <details className="site-menu">
            <summary aria-label="Open website menu" className="header-icon-button">
              <Menu size={19} />
            </summary>
            <nav aria-label="All website sections" className="site-menu-panel">
              <div className="site-menu-heading">
                <span>Explore Esperanza</span>
                <small>Find your next experience</small>
              </div>
              {menuLinks.map(([label, href]) => (
                <Link key={href} href={href}>{label}<ArrowUpRight size={13} /></Link>
              ))}
              <Link href="/booking" className="site-menu-cta">Book a journey <ArrowUpRight size={15} /></Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
