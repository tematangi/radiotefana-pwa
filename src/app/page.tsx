"use client";

import Link from "next/link";
import { site, tarifCommunique, xpf } from "@/lib/config";
import { texteEtat, useLecteur } from "@/components/Lecteur";
import { Archer, GrandLogo } from "@/components/Logo";
import { Programme } from "@/components/Programme";
import { VideoDirect } from "@/components/VideoDirect";

export default function Accueil() {
  const { etat } = useLecteur();
  return (
    <>
      <section aria-label="Le direct" className="overflow-hidden bg-ciel text-encre">
        <div className="mx-auto grid max-w-6xl px-5 pt-3 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-8 lg:px-10 lg:pt-8">
          <div className="lg:pb-14">
            <h1 className="max-w-[34rem]"><GrandLogo /></h1>
            <p className="mt-5 text-lg font-semibold" aria-live="polite">{texteEtat(etat)}</p>
            <p className="max-w-[34ch] text-lg leading-snug">
              Ia ora na ! La radio de Faa&apos;a, jour et nuit, où que vous soyez.
            </p>
            <p className="mt-4 text-lg leading-snug">
              <span className="font-semibold">92.8, 97.4 et 107 FM</span> aux îles du Vent
              <br />
              <span className="font-semibold">90 FM</span> aux îles Sous-le-Vent
            </p>
          </div>
          <Archer className="-mb-16 -mr-24 mt-2 w-[118%] max-w-none justify-self-end lg:-mb-20 lg:-mr-28 lg:w-[125%]" />
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-6xl lg:grid-cols-[1.15fr_1fr] lg:gap-8">
        <section className="py-10 lg:py-16"><Programme /></section>

        <div className="flex flex-col gap-12 px-5 pb-16 lg:px-10 lg:py-16">
          {site.urlVideo && <section aria-label="Le studio en vidéo"><VideoDirect /></section>}

          <section>
            <h2 className="large text-[28px] sm:text-4xl">Une annonce à faire passer ?</h2>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed">
              Fête de quartier, assemblée générale, vente de plats : écrivez votre texte, l&apos;animateur le lit à l&apos;antenne.
            </p>
            <p className="mt-3 max-w-[46ch] text-lg leading-relaxed">
              {xpf(tarifCommunique.prixPassageTTC)} TTC le passage, 20 % de moins à partir de {tarifCommunique.seuilRemise}.
            </p>
            <Link href="/communiques" className="mt-6 inline-flex min-h-13 items-center rounded-[18px] bg-encre px-6 text-lg font-semibold text-white hover:bg-roi">
              Déposer un communiqué
            </Link>
          </section>

          <section>
            <h2 className="large text-[28px] sm:text-4xl">Née après un cyclone</h2>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed">
              En août 1984, après le passage du cyclone Veena, Faa&apos;a ouvre une radio pour donner des nouvelles et relier les familles d&apos;une île à l&apos;autre.
            </p>
            <Link href="/histoire" className="mt-4 inline-flex min-h-11 items-center text-lg font-semibold text-roi underline decoration-2 underline-offset-4">
              Lire l&apos;histoire de la radio
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
