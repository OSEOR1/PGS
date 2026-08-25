// Photos éditoriales (Unsplash) choisies pour illustrer les activités énergétiques de PGS.
const u = (id: string, w = 1600, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const images = {
  heroTanker: u("1611273426858-450d8e3c9fce"), // navire-citerne & terminal, fumées au couchant
  port: u("1494412574643-ff11b0a5c1c3"), // port à conteneurs vu du ciel
  solarField: u("1509391366360-2e959784a276"), // champ de panneaux solaires
  solarSky: u("1508514177221-188b1cf16e9d"), // panneaux solaires, ciel bleu
  turbines: u("1548337138-e87d889cc369"), // éoliennes offshore — énergies renouvelables
  welder: u("1504328345606-18bbc8c9d7d1"), // soudeur, étincelles — maintenance industrielle
  controlRoom: u("1580795479225-c50ab8c3348d"), // opérateur en salle de contrôle, multi-écrans
  electrician: u("1621905251189-08b45d6a269e"), // électricien casque jaune
  hardhatsAerial: u("1541888946425-d81bb19240f5"), // équipe casques sur site, vue aérienne
  earthNight: u("1451187580459-43490279c0fa"), // terre de nuit depuis l'espace
  cityDusk: u("1523731407965-2430cd12f5e4"), // skyline au crépuscule
  cityBridges: u("1519999482648-25049ddd37b1"), // ville, ponts, lumières
  office: u("1504384308090-c894fdcc538d"), // open space bureaux
  meeting: u("1524178232363-1fb2b075b655"), // salle de réunion / présentation
  sunsetMountains: u("1500534623283-312aade485b7"), // coucher de soleil chaud (CTA)
} as const;
