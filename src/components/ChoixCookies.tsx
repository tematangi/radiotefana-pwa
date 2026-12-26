"use client";

import { enregistrerConsentement, useConsentement } from "@/lib/consentement";

export function ChoixCookies() {
  const choix = useConsentement();

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => enregistrerConsentement("oui")} className="min-h-11 rounded-full bg-nuit px-4 text-sm font-semibold text-ecume">
          Tout accepter
        </button>
        <button type="button" onClick={() => enregistrerConsentement("non")} className="min-h-11 rounded-full border border-nuit px-4 text-sm font-semibold text-nuit">
          Tout refuser
        </button>
      </div>
      <p className="text-sm text-tapa-2" aria-live="polite">
        Votre choix actuel :{" "}
        <strong>
          {choix === "oui" ? "vidéos autorisées" : choix === "non" ? "vidéos refusées" : "aucun choix enregistré (vidéos bloquées)"}
        </strong>
      </p>
    </div>
  );
}
