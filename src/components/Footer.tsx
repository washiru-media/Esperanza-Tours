import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Youtube } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function Footer() {
  const db = await createClient();
  const { data } = await db.from("site_settings").select("value").eq("key", "branding").maybeSingle();
  const brand = data?.value as { logo_url?: string | null; social_links?: Record<string, string> } | null;
  const links = brand?.social_links ?? {};
  const social = [
    ["Facebook", links.facebook, Facebook],
    ["Instagram", links.instagram, Instagram],
    ["TikTok", links.tiktok, null],
    ["YouTube", links.youtube, Youtube],
    ["X", links.x, null],
  ] as const;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <Link href="/" aria-label="Esperanza Tourism home" className="footer-logo-link">
              {brand?.logo_url ? (
                <img src={brand.logo_url} alt="Esperanza Tourism" className="footer-logo" />
              ) : (
                <span className="footer-wordmark"><b>ESPERANZA</b><small>TOURISM</small></span>
              )}
            </Link>
            <p className="footer-description">Journeys thoughtfully designed. Discover Kenya and beyond with considered travel experiences and personal service.</p>
            <div className="footer-socials">
              {social.filter(item => item[1]).map(([name, url, Icon]) => (
                <a key={name} href={url as string} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
                  {Icon ? <Icon size={17} /> : <span>{name === "TikTok" ? "♪" : "𝕏"}</span>}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-link-column">
            <p className="footer-heading">Discover</p>
            <Link href="/destinations">Destinations</Link>
            <Link href="/tour-packages">Tour packages</Link>
            <Link href="/safari">Safari experiences</Link>
            <Link href="/accommodation">Accommodation</Link>
            <Link href="/#gallery">Gallery</Link>
          </div>
          <div className="footer-link-column">
            <p className="footer-heading">Plan your trip</p>
            <Link href="/custom-travel">Custom travel</Link>
            <Link href="/transport">Transport</Link>
            <Link href="/airport-transfers">Airport transfers</Link>
            <Link href="/corporate-travel">Corporate travel</Link>
            <Link href="/international-holidays">International holidays</Link>
          </div>
          <div className="footer-contact-column">
            <p className="footer-heading">Let’s talk travel</p>
            <p>Have a destination in mind? Our team is ready to help you shape the details.</p>
            <a href="tel:+254724253280" className="footer-contact-number">+254 724 253 280</a>
            <a href="https://wa.me/254724253280" target="_blank" rel="noopener noreferrer" className="footer-whatsapp">Chat with our team <ArrowUpRight size={15} /></a>
            <Link href="/contact" className="footer-contact-link">Contact us</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Esperanza Tourism. All rights reserved.</span>
          <span>Thoughtfully planned. Beautifully experienced.</span>
        </div>
      </div>
    </footer>
  );
}
