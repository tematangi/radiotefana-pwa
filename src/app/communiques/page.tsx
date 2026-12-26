import type { Metadata } from "next";
import { FormulaireCommunique } from "./FormulaireCommunique";

export const metadata: Metadata = {
  title: "Faire passer un communiqué",
  description: "Déposez votre communiqué pour qu'il soit lu à l'antenne de Radio Tefana.",
};

export default function Communiques() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 lg:grid lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:px-10 lg:py-16">
      <header>
        <h1 className="large text-4xl sm:text-5xl">Faire passer un communiqué</h1>
        <p className="mt-4 max-w-[46ch] text-lg leading-relaxed">
          Écrivez votre annonce comme vous la diriez. La rédaction la programme et l&apos;animateur la lit à l&apos;antenne.
        </p>
      </header>
      <div className="mt-10 lg:mt-2"><FormulaireCommunique /></div>
    </div>
  );
}
