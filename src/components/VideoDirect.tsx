"use client";

import Link from "next/link";
import { site } from "@/lib/config";
import { enregistrerConsentement, useConsentement } from "@/lib/consentement";

// Le lecteur YouTube/Facebook dépose des cookies : il ne se charge
// qu'après l'accord de l'auditeur.
export function VideoDirect() {
  const accord = useConsentement() === "oui";

  if (!site.urlVideo) return null;

  if (!accord) {
    return (
      <div className="flex flex-col items-start gap-4 bg-ciel-pale px-5 py-6">
        <p className="text-lg">
          Le lecteur vidéo est fourni par un service externe qui utilise des cookies.{" "}
          <Link href="/mentions-legales#cookies" className="underline underline-offset-4">En savoir plus</Link>
        </p>
        <button
          type="button"
          onClick={() => enregistrerConsentement("oui")}
          className="min-h-11 rounded-[18px] bg-encre px-5 text-lg font-semibold text-white"
        >
          Afficher la vidéo
        </button>
      </div>
    );
  }

  return (
    <div className="aspect-video overflow-hidden bg-encre">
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
