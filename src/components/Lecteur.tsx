"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { site } from "@/lib/config";

type Etat = "arret" | "chargement" | "lecture" | "erreur" | "indisponible";

const Ctx = createContext<{ etat: Etat; basculer: () => void } | null>(null);

export function useLecteur() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useLecteur hors du LecteurProvider");
  return c;
}

// Un seul lecteur audio pour tout le site : la radio continue
// quand on change de page.
export function LecteurProvider({ children }: { children: ReactNode }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [etat, setEtat] = useState<Etat>(
    site.urlFlux ? "arret" : "indisponible",
  );

  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: "En direct",
      artist: site.nom,
      album: site.sousTitre,
      artwork: [
        { src: "/icone-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icone-512.png", sizes: "512x512", type: "image/png" },
      ],
    });
  }, []);

  const etatRef = useRef<Etat>(etat);
  useEffect(() => {
    etatRef.current = etat;
  }, [etat]);

  const lancer = useCallback(() => {
    const a = audio.current;
    if (!a || !site.urlFlux) return;
    a.src = `${site.urlFlux}${site.urlFlux.includes("?") ? "&" : "?"}t=${Date.now()}`;
    setEtat("chargement");
    a.play().catch(() => setEtat("erreur"));
  }, []);

  const arreter = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    a.pause();
    // On coupe le flux pour reprendre au direct, pas en différé
    a.removeAttribute("src");
    a.load();
    setEtat("arret");
  }, []);

  const basculer = useCallback(() => {
    if (!site.urlFlux) return;
    if (!audio.current) {
      const a = new Audio();
      a.preload = "none";
      a.addEventListener("playing", () => setEtat("lecture"));
      a.addEventListener("waiting", () => setEtat("chargement"));
      a.addEventListener("error", () => {
        if (a.getAttribute("src")) setEtat("erreur");
      });
      audio.current = a;
      if ("mediaSession" in navigator) {
        navigator.mediaSession.setActionHandler("play", lancer);
        navigator.mediaSession.setActionHandler("pause", arreter);
        navigator.mediaSession.setActionHandler("stop", arreter);
      }
    }
    const e = etatRef.current;
    if (e === "lecture" || e === "chargement") arreter();
    else lancer();
  }, [lancer, arreter]);

  return <Ctx.Provider value={{ etat, basculer }}>{children}</Ctx.Provider>;
}

export function texteEtat(etat: Etat) {
  switch (etat) {
    case "lecture":
      return "Lecture en cours";
    case "chargement":
      return "Connexion au direct…";
    case "erreur":
      return "Flux indisponible, réessayez";
    case "indisponible":
      return "Le direct arrive bientôt";
    default:
      return "Appuyez pour écouter";
  }
}

export function BoutonLecture({ grand = false }: { grand?: boolean }) {
  const { etat, basculer } = useLecteur();
  const enLecture = etat === "lecture" || etat === "chargement";
  const taille = grand ? "h-[72px] w-[72px]" : "h-11 w-11";
  const icone = grand ? 28 : 18;
  return (
    <button
      type="button"
      onClick={basculer}
      disabled={etat === "indisponible"}
      aria-label={enLecture ? "Mettre en pause" : "Écouter le direct"}
      className={`${taille} flex shrink-0 items-center justify-center rounded-full bg-lagon text-nuit transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50`}
    >
      {enLecture ? (
        <svg width={icone} height={icone} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
      ) : (
        <svg width={icone} height={icone} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      )}
    </button>
  );
}

// Petite barre « En direct » affichée sur toutes les pages sauf l'accueil
export function MiniLecteur() {
  const { etat } = useLecteur();
  return (
    <div className="mx-auto flex w-full max-w-3xl items-center gap-3 px-4 py-2">
      <BoutonLecture />
      <div className="flex min-w-0 flex-col">
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-hibiscus-clair">
          <span className="h-2 w-2 rounded-full bg-hibiscus" aria-hidden="true" />
          En direct
        </span>
        <span className="truncate text-sm text-brume" aria-live="polite">
          {texteEtat(etat)}
        </span>
      </div>
    </div>
  );
}
