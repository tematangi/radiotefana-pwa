"use client";

import { useEffect, useState } from "react";
import { aConfirmer, grille } from "@/lib/grille";

const jours = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

// Jour et heure de Tahiti, où que se trouve l'auditeur
function maintenant() {
  const p = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Pacific/Tahiti", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(new Date());
  const v = (t: string) => p.find((x) => x.type === t)?.value ?? "";
  return {
    jour: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(v("weekday")),
    heure: `${v("hour")}:${v("minute")}`,
  };
}

export function Programme() {
  const [t, setT] = useState<{ jour: number; heure: string } | null>(null);
  useEffect(() => {
    const maj = () => setT(maintenant());
    const premier = setTimeout(maj, 0);
    const id = setInterval(maj, 30_000);
    return () => { clearTimeout(premier); clearInterval(id); };
  }, []);

  if (!t) return <div className="min-h-[36rem]" />;
  const liste = grille[t.jour];
  const enCours = liste.findLastIndex((e) => e.debut <= t.heure);

  return (
    <>
      <h2 className="large px-5 text-[28px] sm:text-4xl lg:px-10">
        Ce {jours[t.jour]} à l&apos;antenne
      </h2>
      <p className="mt-2 px-5 text-encre-2 lg:px-10">
        Il est {t.heure.replace(":", " h ")} à Faa&apos;a.
        {aConfirmer && " Horaires à confirmer par la radio."}
      </p>
      <ol className="mt-6">
        {liste.map((e, i) => {
          const actif = i === enCours;
          return (
            <li
              key={e.debut + e.titre}
              aria-current={actif ? "true" : undefined}
              className={`flex gap-5 px-5 lg:px-10 ${actif ? "bg-ciel py-5" : "border-b border-filet py-3.5"} ${i < enCours ? "text-encre-2" : ""}`}
            >
              <time dateTime={e.debut} className="w-14 shrink-0 pt-px font-medium tabular-nums">
                {e.debut.replace(":", "h")}
              </time>
              <div>
                <p className={actif ? "large text-2xl" : "text-lg font-semibold leading-snug"}>{e.titre}</p>
                {e.detail && <p className={actif ? "mt-1" : "text-encre-2"}>{e.detail}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
