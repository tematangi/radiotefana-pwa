"use client";

import Link from "next/link";
import { archer, lettres } from "@/lib/logo";
import { useLecteur } from "./Lecteur";

// Cadre des deux lignes du logo, en unités du fichier d'origine
const O = { x: 1401, y: 110, l: 156.5, h: 132 };

function BoutonO({ style, sombre }: { style: React.CSSProperties; sombre?: boolean }) {
  const { etat, basculer } = useLecteur();
  const actif = etat === "lecture" || etat === "chargement";
  const fond = sombre ? "var(--color-ciel)" : "#fff";
  const signe = sombre ? "var(--color-encre)" : "var(--color-roi)";
  return (
    <button
      type="button"
      onClick={basculer}
      disabled={etat === "indisponible"}
      aria-label={actif ? "Couper le direct" : "Écouter le direct"}
      className="o-direct"
      style={style}
    >
      <svg viewBox={`${O.x} ${O.y} ${O.l} ${O.h}`} aria-hidden="true">
        <rect x={O.x} y={O.y} width={O.l} height={O.h} rx="62" fill={fond} />
        {actif ? (
          <path d="M1452 143h18v66h-18z M1488 143h18v66h-18z" fill={signe} opacity={etat === "chargement" ? 0.45 : 1} />
        ) : (
          <path d="M1459 143v66l58-33z" fill={signe} />
        )}
      </svg>
    </button>
  );
}

const pct = (v: number, t: number) => `${(v / t) * 100}%`;

// Grand titre de l'accueil, sur trois lignes : TE / REO / O TEFANA
export function GrandLogo() {
  const L = 458.5;
  const H = 132 + 22 + 132 + 22 + 56;
  const e = L / 1148;
  return (
    <div className="relative w-full" style={{ aspectRatio: `${L} / ${H}` }}>
      <svg viewBox={`0 0 ${L} ${H}`} className="absolute inset-0 h-full w-full" role="img" aria-label="Te Reo o Tefana">
        <g fill="var(--color-encre)">
          <path d={lettres.te} transform="translate(-716.5 -110)" />
          <path d={lettres.re} transform="translate(-1099 44)" />
          <path d={lettres.oTefana} transform={`translate(0 308) scale(${e}) translate(-578 -264)`} />
        </g>
      </svg>
      <BoutonO style={{ left: pct(302, L), top: pct(154, H), width: pct(O.l, L), height: pct(O.h, H) }} />
    </div>
  );
}

// Version de l'en-tête : le logo reste le lecteur sur toutes les pages
export function LogoLecteur() {
  const L = 841;
  const H = 132;
  return (
    <div className="relative h-11" style={{ aspectRatio: `${L} / ${H}` }}>
      <Link href="/" aria-label="Accueil de Radio Tefana" className="absolute inset-y-0 left-0 block" style={{ width: pct(671, L) }}>
        <svg viewBox={`0 0 671 ${H}`} className="h-full w-full" aria-hidden="true">
          <g fill="#fff" transform="translate(-716.5 -110)">
            <path d={lettres.te} />
            <path d={lettres.re} />
          </g>
        </svg>
      </Link>
      <BoutonO sombre style={{ left: pct(684.5, L), top: 0, width: pct(O.l, L), height: "100%" }} />
    </div>
  );
}

export function Archer({ className = "" }: { className?: string }) {
  const { etat } = useLecteur();
  return (
    <svg viewBox="84 38 468 416" className={`${className} ${etat === "lecture" ? "en-lecture" : ""}`} aria-hidden="true">
      <path d={archer.motifs} fill="#fff" />
      <path d={archer.corps} fill="#fff" />
      <path d={archer.arc} fill="var(--color-encre)" />
      <path d={archer.visage} fill="var(--color-encre)" />
      <path d={archer.fleches} fill="#fff" className="fleches" />
    </svg>
  );
}
