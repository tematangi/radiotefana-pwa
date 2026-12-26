"use client";

import { useSyncExternalStore } from "react";

// Choix de l'auditeur sur les vidéos externes, gardé dans son navigateur.
const CLE = "tefana-consentement-video";
const EVENEMENT = "tefana-consentement";

export type Choix = "oui" | "non" | null;

function lire(): Choix {
  try {
    const v = localStorage.getItem(CLE);
    return v === "oui" || v === "non" ? v : null;
  } catch {
    return null;
  }
}

function abonner(rappel: () => void) {
  window.addEventListener("storage", rappel);
  window.addEventListener(EVENEMENT, rappel);
  return () => {
    window.removeEventListener("storage", rappel);
    window.removeEventListener(EVENEMENT, rappel);
  };
}

export function useConsentement(): Choix {
  return useSyncExternalStore(abonner, lire, () => null);
}

export function enregistrerConsentement(v: "oui" | "non") {
  try {
    localStorage.setItem(CLE, v);
  } catch {}
  window.dispatchEvent(new Event(EVENEMENT));
}
