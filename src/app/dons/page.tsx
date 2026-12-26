import type { Metadata } from "next";
import { ModuleDon } from "./ModuleDon";

export const metadata: Metadata = {
  title: "Faire un don",
  description: "Soutenez Radio Tefana, radio associative de Faa'a.",
};

export default function Dons() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-5 px-4 py-6">
      <header className="flex flex-col gap-2 px-1">
        <h1 className="font-titre text-3xl font-extrabold leading-tight">Soutenez la voix de Tefana</h1>
        <p className="text-[15px] leading-relaxed text-brume">
          Radio associative, Tefana vit aussi grâce à ses auditeurs. Māuruuru pour votre soutien !
        </p>
      </header>
      <ModuleDon />
      <ul className="flex flex-col gap-2 px-1 text-[13px] leading-relaxed text-gris-lagon">
        <li>Paiement par un prestataire sécurisé : vos coordonnées bancaires ne sont jamais stockées par la radio.</li>
        <li>[MENTION REÇU FISCAL – à confirmer avec le comptable]</li>
        <li>Dons possibles depuis l&apos;étranger. Pas de chèque.</li>
      </ul>
    </div>
  );
}
