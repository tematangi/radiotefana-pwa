import type { Metadata } from "next";
import { ModuleDon } from "./ModuleDon";

export const metadata: Metadata = {
  title: "Faire un don",
  description: "Soutenez Radio Tefana, radio associative de Faa'a.",
};

export default function Dons() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 lg:grid lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:px-10 lg:py-16">
      <header>
        <h1 className="large text-4xl sm:text-5xl">Soutenez la voix de Tefana</h1>
        <p className="mt-4 max-w-[46ch] text-lg leading-relaxed">
          Radio associative, Tefana vit aussi grâce à ses auditeurs. Māuruuru pour votre soutien !
        </p>
      </header>
      <div className="mt-10 lg:mt-2">
        <ModuleDon />
        <div className="mt-8 flex max-w-[56ch] flex-col gap-3 leading-relaxed text-encre-2">
          <p>La radio ne garde jamais vos coordonnées bancaires. Vous pouvez donner depuis l&apos;étranger. Les chèques ne sont pas acceptés.</p>
          <p>[MENTION REÇU FISCAL – à confirmer avec le comptable]</p>
        </div>
      </div>
    </div>
  );
}
