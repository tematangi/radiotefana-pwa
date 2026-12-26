"use client";

import { useState } from "react";
import { Rib } from "@/components/Rib";
import { site, xpf } from "@/lib/config";

const montants = [1000, 3000, 5000, 10000];
const ligne = "flex min-h-12 cursor-pointer items-center gap-3 border-b border-filet text-lg";
const bouton = "flex min-h-14 items-center justify-center rounded-[18px] px-6 text-lg font-semibold";

export function ModuleDon() {
  const [mensuel, setMensuel] = useState(false);
  const [montant, setMontant] = useState(3000);
  const [autre, setAutre] = useState("");
  const [virement, setVirement] = useState(false);

  const valeur = autre ? Number(autre.replace(/\D/g, "")) || 0 : montant;

  return (
    <div className="flex flex-col gap-7">
      <fieldset>
        <legend className="mb-2 font-semibold">Vous donnez</legend>
        <div className="flex flex-col">
          {[false, true].map((m) => (
            <label key={String(m)} className={ligne}>
              <input type="radio" name="frequence" checked={mensuel === m} onChange={() => setMensuel(m)} className="h-5 w-5 accent-roi" />
              {m ? "Chaque mois" : "Une fois"}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-semibold">Montant</legend>
        <div className="flex flex-col">
          {montants.map((m) => (
            <label key={m} className={ligne}>
              <input
                type="radio"
                name="montant"
                checked={!autre && m === montant}
                onChange={() => {
                  setMontant(m);
                  setAutre("");
                }}
                className="h-5 w-5 accent-roi"
              />
              {xpf(m)}
            </label>
          ))}
        </div>
        <label className="mt-6 flex flex-col gap-2 font-semibold">
          Autre montant, en F CFP
          <input
            inputMode="numeric"
            value={autre}
            onChange={(e) => setAutre(e.target.value)}
            placeholder="2 500"
            className="min-h-12 w-full border-0 border-b-2 border-encre bg-ciel-pale px-3 text-lg font-normal text-encre"
          />
        </label>
      </fieldset>

      <div className="-mx-5 flex flex-col gap-4 bg-ciel px-5 py-6 sm:mx-0">
        <p className="flex items-baseline justify-between gap-4" aria-live="polite">
          <span className="whitespace-nowrap text-lg font-semibold">Votre don</span>
          <span className="large text-right text-2xl">{xpf(valeur)}{mensuel ? " par mois" : ""}</span>
        </p>
        <button type="button" aria-expanded={virement} onClick={() => setVirement((v) => !v)} className={`${bouton} bg-encre text-white hover:bg-roi`}>
          Donner par virement
        </button>
        {virement && (
          <div className="flex flex-col gap-3 text-lg">
            {site.iban ? (
              <Rib libelle={`DON ${mensuel ? "MENSUEL " : ""}+ votre nom`} />
            ) : (
              <p>Demandez le RIB à la radio au 40 81 97 97.</p>
            )}
            {mensuel && <p className="text-base">Pour un don chaque mois, demandez un virement permanent à votre banque.</p>}
          </div>
        )}
        {site.urlDonPaypal ? (
          <a href={site.urlDonPaypal} target="_blank" rel="noopener noreferrer" className={`${bouton} bg-white text-encre`}>
            Donner avec PayPal
          </a>
        ) : (
          <p>Le paiement par carte et par PayPal arrive bientôt.</p>
        )}
      </div>
    </div>
  );
}
