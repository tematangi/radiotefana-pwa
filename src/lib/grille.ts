// Grille d'antenne. Source : « Grille d'antenne TE REO O TEFANA 2014 » (archives de l'association).
// À remplacer par la grille actuelle : mettre alors aConfirmer à false.
export const aConfirmer = true;

export type Emission = { debut: string; titre: string; detail?: string };

const semaine = (matin: Emission[], apresMidi: Emission[] = []): Emission[] =>
  [
    { debut: "05:00", titre: "Te ao mā'ohi i te po'ipo'i", detail: "Le réveil en musiques d'antan" },
    { debut: "06:30", titre: "Ve'a poto", detail: "La revue de presse" },
    ...matin,
    { debut: "10:30", titre: "Communiqués des associations" },
    { debut: "11:30", titre: "Ve'a avatea", detail: "Le journal de la mi-journée" },
    { debut: "13:15", titre: "Avis de départ et avis de décès" },
    { debut: "14:25", titre: "Musique et dédicaces" },
    ...apresMidi,
    { debut: "17:00", titre: "Ve'a avatea", detail: "Rediffusion" },
  ].sort((a, b) => a.debut.localeCompare(b.debut));

const commune: Emission = { debut: "08:30", titre: "Ve'a o Faa'a", detail: "Le journal de la commune" };
const sport: Emission = { debut: "07:15", titre: "Heiva fa'aeta'etara'a tino", detail: "Le rendez-vous du sport" };

// 0 = dimanche
export const grille: Emission[][] = [
  [
    { debut: "06:00", titre: "Iritira'a", detail: "Ouverture de l'antenne" },
    { debut: "06:30", titre: "Avis de décès" },
    { debut: "07:30", titre: "Te parau a te Atua" },
    { debut: "08:00", titre: "Musique non stop" },
    { debut: "10:00", titre: "Purera'a" },
    { debut: "10:40", titre: "Musique et dédicaces" },
    { debut: "16:30", titre: "Avis de décès" },
  ],
  semaine([sport, commune]),
  semaine([]),
  semaine([sport, commune], [{ debut: "15:00", titre: "Parau tumu", detail: "Avec Littéramā'ohi" }]),
  semaine([{ debut: "08:30", titre: "Tai vevo mag" }]),
  semaine([sport, commune], [{ debut: "15:00", titre: "Kaina music" }]),
  [
    { debut: "06:00", titre: "Iritira'a", detail: "Ouverture de l'antenne" },
    { debut: "06:30", titre: "Avis de décès" },
    { debut: "08:00", titre: "Tai vevo live", detail: "Les artistes jouent au studio" },
    { debut: "13:15", titre: "Avis de décès" },
    { debut: "14:00", titre: "Top 20" },
    { debut: "15:00", titre: "Musique et dédicaces" },
    { debut: "16:40", titre: "Avis de décès" },
  ],
];
