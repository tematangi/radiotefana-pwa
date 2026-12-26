"use client";

import { site } from "@/lib/config";
import { BoutonLecture, texteEtat, useLecteur } from "@/components/Lecteur";
import { VideoDirect } from "@/components/VideoDirect";

const grille = [
  { heure: "[06:00]", titre: "[Émission du matin]" },
  { heure: "[12:00]", titre: "[Journal en reo mā'ohi]" },
  { heure: "[18:00]", titre: "[Libre antenne]" },
];

const faaa = [
  { titre: "Agenda", texte: "Fêtes, quartiers, associations" },
  { titre: "Commerces", texte: "Annonceurs et artisans locaux" },
  { titre: "Sport", texte: "AS Tefana, stade Louis Ganivet" },
  { titre: "Patrimoine", texte: "Marae Taumata, motu, Vaitupa" },
];

export default function Accueil() {
  const { etat } = useLecteur();
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 pb-10 pt-4">
      <p className="px-1 text-[15px] text-brume">
        Ia ora na ! Écoutez-nous 24 h/24, de Faa&apos;a au reste du monde.
      </p>

      <section aria-label="Direct radio" className="flex flex-col gap-4 rounded-3xl bg-nuit-2 p-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-hibiscus" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-hibiscus-clair">En direct</span>
          <span className="ml-auto text-xs text-gris-lagon">[HORAIRE]</span>
        </div>
        <div className="flex flex-col gap-1">
          <h1 className="font-titre text-2xl font-bold">[NOM DE L&apos;ÉMISSION]</h1>
          <span className="text-sm text-gris-lagon">avec [ANIMATEUR·RICE]</span>
        </div>
        <div className="flex items-center gap-4">
          <BoutonLecture grand />
          <div className="flex flex-col gap-1">
            <span className="text-[15px] font-semibold" aria-live="polite">{texteEtat(etat)}</span>
            <span className="text-xs text-gris-lagon">Continue même écran verrouillé</span>
          </div>
        </div>
      </section>

      <section id="video" className="flex scroll-mt-40 flex-col gap-3">
        <h2 className="font-titre text-xl font-bold">Le studio en vidéo</h2>
        <VideoDirect />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-titre text-xl font-bold">Aujourd&apos;hui sur Tefana</h2>
        <ul className="overflow-hidden rounded-3xl bg-nuit-2">
          {grille.map((g) => (
            <li key={g.heure} className="flex gap-4 border-b border-trait px-4 py-3.5 last:border-0">
              <span className="w-14 font-semibold text-lagon-clair">{g.heure}</span>
              <span>{g.titre}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-titre text-xl font-bold">Faa&apos;a, notre commune</h2>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {faaa.map((c) => (
            <div key={c.titre} className="flex flex-col gap-1 rounded-2xl bg-ecume p-3.5 text-nuit">
              <span className="font-bold">{c.titre}</span>
              <span className="text-[13px] text-[#3B5560]">{c.texte}</span>
            </div>
          ))}
        </div>
      </section>

      <a
        href={site.urlFacebook}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-13 items-center justify-center rounded-full bg-hibiscus px-5 text-[15px] font-semibold text-white no-underline hover:brightness-110"
      >
        Suivre Radio Tefana sur Facebook
      </a>
    </div>
  );
}
