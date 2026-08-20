import type { AboutCrumb } from "~/data/about";

export const collaborationPage = {
  title: "Collaboration",
  subtitle:
    "MNOU works hand in hand with interim university councils across the country to deliver the Interim Education Program.",
  crumbs: [{ label: "Home", href: "/" }, { label: "Collaboration" }] as AboutCrumb[],
  eyebrow: "Collaboration",
  heading: "Who collaborates with us",
  lede: "MNOU works hand in hand with interim university councils across the country to deliver the Interim Education Program.",
  note: "Logos shown are sample placeholders representing each partner institution.",
};

export interface Partner {
  acronym: string;
  name: string;
  image: string;
  url?: string;
  external?: boolean;
}

const PLACEHOLDER = "https://www.mnou.university/";

export const partners: Partner[] = [
  {
    acronym: "IAC",
    name: "Interim Administrative Council (Monywa University)",
    image: "/iucs-logos/monywa-u-ac.jpg",
    url: "https://www.facebook.com/people/Monywa-University-Interim-Administrative-Council/100067855294477/",
    external: true,
  },
  {
    acronym: "IUC",
    name: "Interim University Council (Bhamo)",
    image: "/iucs-logos/ucsb-bhamo-iuc.jpg",
    url: PLACEHOLDER,
  },
  {
    acronym: "UCT",
    name: "University Council (Taunggok University)",
    image: "/iucs-logos/taunggok-uct.jpeg",
    url: PLACEHOLDER,
  },
  {
    acronym: "HTU",
    name: "Hinthada Technological University IUAC",
    image: "/iucs-logos/hinthada-tu-iuac.jpg",
    url: "https://www.facebook.com/htuiuac",
    external: true,
  },
  {
    acronym: "BUC",
    name: "Bago University Interim Administrative Council",
    image: "/iucs-logos/bago-iuac.jpg",
    url: "https://www.facebook.com/iac.bagouniversity",
    external: true,
  },
  {
    acronym: "UON",
    name: "University of Nursing (Mandalay) — Interim University Council",
    image: "/iucs-logos/uon-mandalay-iumc.jpg",
    url: "https://www.facebook.com/IUCUONMandalay",
    external: true,
  },
  {
    acronym: "NUAC",
    name: "National University of Arts and Culture — Yangon",
    image: "/iucs-logos/nuac-yangon.jpg",
    url: "https://www.facebook.com/IUCUONMandalay",
    external: true,
  },
  {
    acronym: "UMC",
    name: "University of Mandalay Interim Council",
    image: "/iucs-logos/umc-mandalay.jpeg",
    url: "https://www.facebook.com/umic22222",
    external: true,
  },
  {
    acronym: "YAU",
    name: "Yezin Agricultural University Interim Council",
    image: "/iucs-logos/yau-agri.png",
    url: "https://www.facebook.com/profile.php?id=100067551173044",
    external: true,
  },
  {
    acronym: "DTU",
    name: "Dawei Technological University Council",
    image: "/iucs-logos/dtu-dawei.jpg",
    url: "https://www.facebook.com/dtuinterimcouncil",
    external: true,
  },
  {
    acronym: "ILU",
    name: "Interim Lashio University Council",
    image: "/iucs-logos/ilu-lashio.jpg",
    url: "https://www.facebook.com/LsoUC21",
    external: true,
  },
  {
    acronym: "NMC",
    name: "Interim National Management Degree College Council",
    image: "/iucs-logos/nmc.jpg",
    url: "https://www.facebook.com/profile.php?id=100069636201197",
    external: true,
  },
  {
    acronym: "IVS",
    name: "Interim University Council — Veterinary Science",
    image: "/iucs-logos/ivs-vet.png",
    url: "https://www.facebook.com/iuacuvs",
    external: true,
  },
  {
    acronym: "KUC",
    name: "Kyaukse University Administrative Council",
    image: "/iucs-logos/kuc-kyaukse.jpg",
    url: "https://www.facebook.com/iac.kyaukseuniversity",
    external: true,
  },
  {
    acronym: "MUC",
    name: "Maubin University Interim Administrative Council",
    image: "/iucs-logos/muc-maubin.jpg",
    url: "https://www.facebook.com/iac.kyaukseuniversity",
    external: true,
  },
  {
    acronym: "SMV",
    name: "Singapore-Myanmar Vocational Training Institute",
    image: "/iucs-logos/smvti.jpg",
    url: PLACEHOLDER,
  },
  {
    acronym: "WYU",
    name: "West Yangon University — Interim Administrative Council",
    image: "/iucs-logos/wyu-west-yangon.jpg",
    url: PLACEHOLDER,
  },
];
