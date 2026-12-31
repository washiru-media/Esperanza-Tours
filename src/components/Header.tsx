import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

const desktopLinks = [
  ["Destinations", "/destinations"],
  ["Tour Packages", "/tour-packages"],
  ["Accommodation", "/accommodation"],
  ["Transport", "/transport"],
  ["About", "/about"],
];

const menuLinks = [
  ["Home", "/"],
  ["Destinations", "/destinations"],
  ["Tour Packages", "/tour-packages"],
  ["Gallery", "/#gallery"],
  ["Accommodation", "/accommodation"],
  ["Transport", "/transport"],
  ["Airport Transfers", "/airport-transfers"],
  ["Safari", "/safari"],
  ["Corporate Travel", "/corporate-travel"],
  ["International Holidays", "/international-holidays"],
  ["Custom Travel", "/custom-travel"],
  ["About", "/about"],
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
    <header className="sticky top-0 z-50 border-b border-[#e9e2d5] bg-[#fffaf5]/95 backdrop-blur">
      <div className="container flex h-[76px] items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="Esperanza Tourism home"
          className="flex h-[66px] w-[150px] shrink-0 items-center sm:w-[175px]"
        >
          {logo ? (
            <img
              src={logo}
              alt="Esperanza Tourism"
              className="max-h-[66px] max-w-full object-contain object-left"
            />
          ) : (
            <img
              src="/esperanza-tourism-logo.svg"
              alt="Esperanza Tourism"
              className="max-h-[66px] max-w-full object-contain object-left"
            />
          )}
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {desktopLinks.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="text-[11px] font-semibold uppercase tracking-[.12em] text-[#34443c] hover:text-[#a3834d]"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/booking" className="btn-primary hidden sm:inline-flex">
            Plan your journey
          </Link>

          <a
            href="tel:+254724253280"
            aria-label="Call Esperanza Tourism"
            className="grid size-10 place-items-center border border-[#d8cfbf] text-[#24201d]"
          >
            <Phone size={16} />
          </a>

          <details className="group relative">
            <summary
              aria-label="Open website menu"
              className="grid size-10 cursor-pointer list-none place-items-center border border-[#d8cfbf] text-[#24201d] [&::-webkit-details-marker]:hidden"
            >
              <Menu size={19} />
            </summary>

            <nav
              aria-label="All website sections"
              className="absolute right-0 top-12 z-50 grid max-h-[min(75vh,640px)] w-[min(19rem,calc(100vw-2rem))] gap-1 overflow-y-auto border border-[#ead9ca] bg-[#fffdf8] p-3 shadow-xl"
            >
              <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[.2em] text-[#a45b20]">
                Explore Esperanza
              </p>
              {menuLinks.map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="border-b border-[#eee7dc] px-3 py-3 text-xs font-medium uppercase tracking-[.12em] text-[#342d27] transition-colors hover:bg-[#fff1e5] hover:text-[#d85d00]"
                >
                  {label}
                </Link>
              ))}
              <Link href="/booking" className="btn-primary mt-2 justify-center">
                Book a journey
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
