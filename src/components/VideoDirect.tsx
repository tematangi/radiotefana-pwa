"use client";

import Link from "next/link";
import { site } from "@/lib/config";
import { enregistrerConsentement, useConsentement } from "@/lib/consentement";

// Le lecteur YouTube/Facebook dépose des cookies : il ne se charge
// qu'après l'accord de l'auditeur.
export function VideoDirect() {
  const accord = useConsentement() === "oui";

  if (!site.urlVideo) {
    return (
      <div className="flex h-52 flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-bord bg-nuit-3 px-6 text-center text-gris-lagon">
        <IconeCamera />
        <span className="text-sm">Le direct vidéo du studio arrive bientôt.</span>
      </div>
    );
  }

  if (!accord) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-bord bg-nuit-3 px-6 py-8 text-center text-gris-lagon">
        <IconeCamera />
        <p className="text-sm">
          Le lecteur vidéo est fourni par un service externe qui utilise des cookies.{" "}
          <Link href="/mentions-legales#cookies" className="text-lagon-clair">En savoir plus</Link>
        </p>
        <button
          type="button"
          onClick={() => enregistrerConsentement("oui")}
          className="min-h-11 rounded-full bg-ecume px-5 text-sm font-semibold text-nuit"
        >
          Afficher la vidéo
        </button>
      </div>
    );
  }

  return (
    <div className="aspect-video overflow-hidden rounded-3xl bg-nuit-3">
      <iframe
        src={site.urlVideo}
        title="Direct vidéo du studio de Radio Tefana"
        className="h-full w-full"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    </div>
  );
}

function IconeCamera() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="M16 10l5-3v10l-5-3z" />
    </svg>
  );
}
