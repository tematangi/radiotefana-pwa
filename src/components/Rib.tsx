import { site } from "@/lib/config";

export function Rib({ libelle }: { libelle: string }) {
  const lignes = [
    ["Titulaire", site.titulaire],
    ["IBAN", site.iban],
    ["BIC", site.bic],
    ["Libellé à indiquer", libelle],
  ];
  return (
    <dl className="flex flex-col gap-3 text-lg">
      {lignes.map(([nom, valeur]) => (
        <div key={nom}>
          <dt>{nom}</dt>
          <dd className="font-semibold tabular-nums">{valeur}</dd>
        </div>
      ))}
    </dl>
  );
}
