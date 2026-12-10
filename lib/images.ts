export const images = {
  hero: { alt: "Eine junge Frau hält lächelnd eine limefarbene Bankkarte ins Sonnenlicht", position: "center" },
  everyday: { alt: "Forest Green Debitkarte und Smartphone mit Banking-App auf Lavendel", position: "center" },
  invest: { alt: "Ein Mann im grünen Overshirt schaut vor einer Lavendelwand auf sein Smartphone", position: "center" },
  home: { alt: "Ein Paar richtet eine helle Wohnung mit großen Fenstern ein", position: "center" },
  young: { alt: "Eine junge Frau in grüner Jacke unterwegs in der Stadt", position: "center 42%" },
  family: { alt: "Eltern und Kind lachen beim Pfannkuchenmachen in der Küche", position: "center 42%" },
  best: { alt: "Eine Frau mit silbernem Haar und ihr Begleiter machen einen Ausflug mit Fahrrädern", position: "center 38%" },
  "member-teaser": { alt: "Zwei Freundinnen lachen an einem grünen Geländer auf einer Dachterrasse", position: "center" },
  membership: { alt: "Drei Menschen verschiedener Generationen unterhalten sich an einem gemeinsamen Tisch", position: "center" },
  cash: { alt: "Eine Hand greift nach einem Smartphone mit Guthabenübersicht auf einer apricotfarbenen Fläche", position: "center" },
  direct: { alt: "Smartphone mit einem Kurschart auf einem salbeigrünen Tisch", position: "center" },
  personal: { alt: "Zwei Frauen besprechen Anlagepläne bei Tageslicht an einem Tisch", position: "center" },
} as const;

export type ImageName = keyof typeof images;
