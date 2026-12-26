"use client";

import { enregistrerConsentement, useConsentement } from "@/lib/consentement";

export function ChoixCookies() {
  const choix = useConsentement();

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => enregistrerConsentement("oui")} className="min-h-11 rounded-[18px] bg-encre px-5 text-lg font-semibold text-white hover:bg-roi">
          Tout accepter
        </button>
        <button type="button" onClick={() => enregistrerConsentement("non")} className="min-h-11 rounded-[18px] border-2 border-encre px-5 text-lg font-semibold">
          Tout refuser
        </button>
      </div>
      <p className="text-lg" aria-live="polite">
        Votre choix actuel :{" "}
        <strong>
          {choix === "oui" ? "vidéos autorisées" : choix === "non" ? "vidéos refusées" : "aucun choix enregistré (vidéos bloquées)"}
        </strong>
      </p>
    </div>
  );
}
