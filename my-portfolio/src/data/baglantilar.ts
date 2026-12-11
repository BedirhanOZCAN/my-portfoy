export type BaglantiId = "github" | "linkedin" | "eposta";

export type Baglanti = {
  id: BaglantiId;
  etiket: string;
  href: string;
  disBaglanti: boolean;
};

export const githubProfilUrl = "https://github.com/BedirhanOZCAN";

export const baglantilar: Baglanti[] = [
  {
    id: "github",
    etiket: "GitHub",
    href: githubProfilUrl,
    disBaglanti: true,
  },
  {
    id: "linkedin",
    etiket: "LinkedIn",
    href: "https://www.linkedin.com/in/bedirhan-özcan-87ab98332/",
    disBaglanti: true,
  },
  {
    id: "eposta",
    etiket: "E-posta",
    href: "mailto:bedirhanozcn0@gmail.com",
    disBaglanti: false,
  },
];
