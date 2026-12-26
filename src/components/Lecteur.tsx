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
      return "Vous écoutez le direct";
    case "chargement":
      return "Connexion au direct…";
    case "erreur":
      return "Le direct est coupé pour le moment. Réessayez plus tard.";
    case "indisponible":
      return "Le direct arrive bientôt";
    default:
      return "Appuyez sur le O pour écouter";
  }
}
