"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/config";
import { MiniLecteur } from "./Lecteur";

const liens = [
  { href: "/", label: "Direct" },
  { href: "/#video", label: "Vidéo" },
  { href: "/histoire", label: "Histoire" },
  { href: "/communiques", label: "Communiqués" },
  { href: "/dons", label: "Faire un don", accent: true },
];

export function EnTete() {
  const chemin = usePathname();
  return (
    <header className="sticky top-0 z-20 bg-nuit text-ecume">
      <div className="bande-tapa" aria-hidden="true" />
      <div className="mx-auto flex max-w-3xl items-center justify-between px-5 pb-1 pt-3">
        <Link href="/" className="flex flex-col no-underline">
          <span className="font-titre text-2xl font-extrabold tracking-tight">
            {site.nom}
          </span>
          <span className="text-xs uppercase tracking-[0.15em] text-gris-lagon">
            {site.sousTitre}
          </span>
        </Link>
        <a
          href={site.urlFacebook}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Page Facebook de Radio Tefana"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-nuit-2 text-ecume hover:bg-trait"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />
          </svg>
        </a>
      </div>
      <nav aria-label="Navigation principale" className="border-b border-trait">
        <div className="mx-auto flex max-w-3xl gap-1 overflow-x-auto px-3">
          {liens.map((l) => {
            const actif = l.href === chemin;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={actif ? "page" : undefined}
                className={`flex min-h-12 items-center whitespace-nowrap border-b-[3px] px-3 text-sm no-underline ${
                  actif
                    ? "border-lagon font-semibold text-lagon-clair"
                    : "border-transparent " +
                      (l.accent ? "font-semibold text-hibiscus-clair" : "text-brume hover:text-ecume")
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>
      </nav>
      {chemin !== "/" && (
        <div className="border-b border-trait bg-nuit-2">
          <MiniLecteur />
        </div>
      )}
    </header>
  );
}
