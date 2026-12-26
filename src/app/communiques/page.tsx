import type { Metadata } from "next";
import { FormulaireCommunique } from "./FormulaireCommunique";

export const metadata: Metadata = {
  title: "Faire passer un communiqué",
  description: "Déposez votre communiqué pour qu'il soit lu à l'antenne de Radio Tefana.",
};

export default function Communiques() {
  return (
    <div className="flex flex-1 flex-col bg-sable text-tapa">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-5 px-4 py-6">
        <header className="flex flex-col gap-2 px-1">
          <h1 className="font-titre text-3xl font-extrabold leading-tight">Faire passer un communiqué</h1>
          <p className="text-[15px] leading-relaxed text-tapa-2">
            Une info pour les auditeurs ? Déposez votre texte, la rédaction le programme à l&apos;antenne.
          </p>
        </header>
        <FormulaireCommunique />
      </div>
    </div>
  );
}
