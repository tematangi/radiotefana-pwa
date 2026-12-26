import type { Metadata } from "next";
import { Archer } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Notre histoire",
  description: "Radio Tefana, la voix de Faa'a depuis 1984.",
};

const etapes = [
  {
    titre: "Après le cyclone Veena",
    texte: "La radio est créée en août 1984 pour informer la population de Faa'a sur les secours et la reconstruction.",
  },
  {
    titre: "Une radio associative",
    texte: "Gérée par l'association Te Reo o Tefana, elle donne la parole aux habitants et fait vivre le reo mā'ohi.",
  },
  {
    titre: "Des îles du Vent aux archipels",
    texte: "D'abord captée à Tahiti et Moorea, la radio s'est étendue vers les autres îles du fenua.",
  },
  {
    titre: "Partout dans le monde",
    texte: "Avec ce site, la famille polynésienne à l'étranger écoute Tefana en direct.",
  },
];

const faaa = [
  { titre: "Patrimoine", texte: "Le marae Taumata, les motu, la source de Vaitupa" },
  { titre: "Sport", texte: "L'AS Tefana, fondée en 1933, au stade Louis Ganivet" },
  { titre: "Économie", texte: "Les commerces, les artisans et les entreprises de la zone aéroportuaire" },
  { titre: "Vie de quartier", texte: "Les associations, les paroisses, les écoles et les fêtes" },
];

export default function Histoire() {
  return (
    <>
      <header className="overflow-hidden bg-ciel text-encre">
        <div className="mx-auto grid max-w-6xl px-5 pt-10 lg:grid-cols-2 lg:gap-8 lg:px-10 lg:pt-16">
          <div className="lg:pb-16">
            <h1 className="large text-4xl sm:text-5xl">La voix de Tefana, depuis 1984</h1>
            <p className="mt-5 max-w-[40ch] text-lg leading-relaxed">
              Tefana, c&apos;est l&apos;ancien nom de Faa&apos;a. La radio est née ici, au service de ses habitants.
            </p>
          </div>
          <Archer className="-mb-24 mt-8 w-[90%] justify-self-end lg:-mb-32 lg:mt-0 lg:w-full" />
        </div>
      </header>

      <div className="mx-auto w-full max-w-6xl px-5 lg:px-10">
        <section aria-label="Les étapes de la radio" className="py-10 lg:py-16">
          {etapes.map((e) => (
            <div key={e.titre} className="border-b border-filet py-6 first:pt-0 lg:grid lg:grid-cols-2 lg:gap-8">
              <h2 className="large text-2xl sm:text-3xl">{e.titre}</h2>
              <p className="mt-3 max-w-[52ch] text-lg leading-relaxed lg:mt-0.5">{e.texte}</p>
            </div>
          ))}
        </section>

        <section className="pb-16 lg:grid lg:grid-cols-2 lg:gap-8">
          <div>
            <h2 className="large text-[28px] sm:text-4xl">Faa&apos;a, porte du fenua</h2>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed">
              Plus grande commune du pays, Faa&apos;a accueille l&apos;aéroport international de Tahiti. La radio met en avant ceux qui la font vivre.
            </p>
          </div>
          <dl className="mt-8 flex flex-col gap-5 text-lg lg:mt-2">
            {faaa.map((c) => (
              <div key={c.titre}>
                <dt className="font-semibold">{c.titre}</dt>
                <dd className="text-encre-2">{c.texte}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
