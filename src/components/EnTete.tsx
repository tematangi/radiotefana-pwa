"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { texteEtat, useLecteur } from "./Lecteur";
import { LogoLecteur } from "./Logo";

const liens = [
  { href: "/", label: "Direct" },
  { href: "/histoire", label: "Histoire" },
  { href: "/communiques", label: "Communiqués" },
  { href: "/dons", label: "Faire un don" },
];

export function EnTete() {
  const chemin = usePathname();
  const { etat } = useLecteur();
  const accueil = chemin === "/";
  return (
    <header className={accueil ? "bg-ciel text-encre" : "sur-encre sticky top-0 z-20 bg-encre text-white"}>
      <div className="mx-auto flex max-w-6xl flex-col gap-x-10 px-5 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        {!accueil && (
          <div className="flex items-center gap-4 pt-3 sm:py-3">
            <LogoLecteur />
            <span className="sr-only" aria-live="polite">{texteEtat(etat)}</span>
          </div>
        )}
        <nav aria-label="Navigation principale" className="-mx-1 flex justify-between gap-1 sm:justify-start sm:gap-6">
          {liens.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.href === chemin ? "page" : undefined}
              className="flex min-h-12 items-center px-1 text-[15px] font-medium no-underline decoration-2 underline-offset-[6px] hover:underline aria-[current=page]:underline"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
