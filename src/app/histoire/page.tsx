import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notre histoire",
  description: "Radio Tefana, la voix de Faa'a depuis 1984.",
};

const etapes = [
  {
    titre: "1984 · Après le cyclone Veena",
    texte: "La radio est créée en août pour informer la population de Faa'a sur les secours et la reconstruction.",
    fort: true,
  },
  {
    titre: "Une radio associative",
    texte: "Gérée par l'association Te Reo o Tefana, elle donne la parole aux habitants et fait vivre le reo mā'ohi.",
  },
  {
    titre: "Des îles du Vent aux archipels",
    texte: "D'abord captée à Tahiti et Moorea, la radio couvre aujourd'hui l'essentiel du fenua.",
  },
  {
    titre: "Aujourd'hui · Partout dans le monde",
    texte: "Avec l'appli, la famille polynésienne à l'étranger écoute Tefana en direct.",
    fort: true,
  },
];

const faaa = [
  { titre: "Patrimoine", texte: "Marae Taumata, les motu, la source de Vaitupa" },
  { titre: "Sport", texte: "AS Tefana, fondée en 1933 – stade Louis Ganivet" },
  { titre: "Économie", texte: "Commerces, artisans et entreprises de la zone aéroportuaire" },
  { titre: "Vie de quartier", texte: "Associations, paroisses, écoles et fêtes de quartier" },
];

export default function Histoire() {
  return (
    <div className="flex flex-1 flex-col bg-sable text-tapa">
      <div className="bande-tapa-sable" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-5 py-6">
        <header className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-[0.15em] text-tapa-3">Te Reo o Tefana</span>
          <h1 className="font-titre text-4xl font-extrabold leading-tight">La voix de Tefana, depuis 1984</h1>
          <p className="text-[15px] leading-relaxed text-tapa-2">
            Tefana, c&apos;est l&apos;ancien nom de Faa&apos;a. La radio est née ici, au service de ses habitants.
          </p>
        </header>

        <ol aria-label="Frise chronologique" className="flex flex-col">
          {etapes.map((e, i) => (
            <li key={e.titre} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className={`h-3.5 w-3.5 shrink-0 rounded-full ${e.fort ? "bg-hibiscus" : "bg-lagon-fonce"}`} aria-hidden="true" />
                {i < etapes.length - 1 && <span className="w-0.5 flex-1 bg-[#C8A27A]" aria-hidden="true" />}
              </div>
              <div className="flex flex-col gap-1 pb-5">
                <h2 className="font-titre text-lg font-bold">{e.titre}</h2>
                <p className="text-sm leading-relaxed text-tapa-2">{e.texte}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="flex h-40 items-center justify-center rounded-3xl border border-dashed border-[#A07E5E] bg-sable-2 px-6 text-center text-sm text-[#5A4330]">
          [PHOTO D&apos;ARCHIVE DU STUDIO – fournie par la radio]
        </div>
      </div>

      <section className="bg-nuit text-ecume">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-5 py-7">
          <h2 className="font-titre text-3xl font-extrabold">Faa&apos;a, porte du fenua</h2>
          <p className="text-sm leading-relaxed text-brume">
            Plus grande commune du pays, Faa&apos;a accueille l&apos;aéroport international de Tahiti. La radio met en avant ceux qui la font vivre.
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {faaa.map((c) => (
              <div key={c.titre} className="flex flex-col gap-0.5 rounded-2xl bg-nuit-2 px-4 py-3.5">
                <span className="font-bold">{c.titre}</span>
                <span className="text-[13px] text-gris-lagon">{c.texte}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
