"use client";

import { useState } from "react";
import { site, xpf } from "@/lib/config";

const montants = [1000, 3000, 5000, 10000];

export function ModuleDon() {
  const [mensuel, setMensuel] = useState(false);
  const [montant, setMontant] = useState(3000);
  const [autre, setAutre] = useState("");
  const [virement, setVirement] = useState(false);

  const valeur = autre ? Number(autre.replace(/\D/g, "")) || 0 : montant;
  const resume = `${xpf(valeur)}${mensuel ? " / mois" : ""}`;

  const segment = (actif: boolean) =>
    `flex-1 min-h-11 rounded-full text-sm font-semibold ${actif ? "bg-ecume text-nuit" : "text-brume"}`;

  return (
    <div className="flex flex-col gap-5 rounded-3xl bg-nuit-2 p-5">
      <div role="group" aria-label="Fréquence du don" className="flex rounded-full bg-nuit-3 p-1">
        <button type="button" aria-pressed={!mensuel} onClick={() => setMensuel(false)} className={segment(!mensuel)}>Une fois</button>
        <button type="button" aria-pressed={mensuel} onClick={() => setMensuel(true)} className={segment(mensuel)}>Chaque mois</button>
      </div>

      <div className="flex flex-col gap-2.5">
        <span className="text-[13px] text-gris-lagon">Montant</span>
        <div role="group" aria-label="Montant du don" className="grid grid-cols-2 gap-2.5">
          {montants.map((m) => {
            const actif = !autre && m === montant;
            return (
              <button
                key={m}
                type="button"
                aria-pressed={actif}
                onClick={() => {
                  setMontant(m);
                  setAutre("");
                }}
                className={`min-h-14 rounded-2xl font-titre text-lg font-bold ${
                  actif ? "border-2 border-ecume bg-ecume text-nuit" : "border border-bord text-ecume"
                }`}
              >
                {xpf(m)}
              </button>
            );
          })}
        </div>
        <label className="flex flex-col gap-1.5 text-[13px] text-gris-lagon">
          Autre montant (XPF)
          <input
            inputMode="numeric"
            value={autre}
            onChange={(e) => setAutre(e.target.value)}
            placeholder="Ex. 2 500"
            className="min-h-12 rounded-xl border border-bord bg-nuit px-3.5 text-base text-ecume"
          />
        </label>
      </div>

      <div className="flex flex-col gap-2.5">
        <span className="text-[13px] text-gris-lagon">Moyen de paiement</span>
        <button
          type="button"
          disabled
          className="flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-lagon text-[15px] font-bold text-nuit disabled:opacity-60"
        >
          Carte bancaire · {resume} <span className="text-xs font-semibold">(bientôt)</span>
        </button>
        {site.urlDonPaypal ? (
          <a
            href={site.urlDonPaypal}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center rounded-2xl border border-bord text-sm font-semibold text-ecume no-underline hover:bg-nuit"
          >
            Donner avec PayPal
          </a>
        ) : (
          <button type="button" disabled className="min-h-12 rounded-2xl border border-bord text-sm font-semibold text-ecume opacity-60">
            PayPal (bientôt)
          </button>
        )}
        <button
          type="button"
          aria-expanded={virement}
          onClick={() => setVirement((v) => !v)}
          className="min-h-12 rounded-2xl border border-bord text-sm font-semibold text-ecume hover:bg-nuit"
        >
          Virement bancaire
        </button>
        {virement && (
          <div className="flex flex-col gap-1 rounded-2xl bg-nuit-3 p-4 text-sm text-brume">
            <span>IBAN : {site.iban || "[IBAN DE LA RADIO]"}</span>
            <span>Libellé : DON {mensuel ? "MENSUEL" : ""} + votre nom</span>
            <span>Montant : {resume}</span>
          </div>
        )}
      </div>
    </div>
  );
}
