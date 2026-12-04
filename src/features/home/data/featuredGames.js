import equinoxImage from "../../../assets/card-image/equinox.png";
import metropolysImage from "../../../assets/card-image/metrobolice.png";
import mafiaImage from "../../../assets/card-image/mafia.png";
import catanImage from "../../../assets/card-image/catan.png";
import deceptionImage from "../../../assets/card-image/desipstion.png";

export const GAMES = [
  {
    id: "equinox",
    name: "إكوينوكس",
    englishName: "Equinox",
    category: "ألعاب سهرة",
    description: "مغامرة مليئة بالغموض والتحدي",
    players: "2–5",
    duration: "45 د",
    age: "+10",
    price: "28,000",
    image: equinoxImage,
  },
  {
    id: "metropolys",
    name: "متروبوليس",
    englishName: "Metropolys",
    category: "استراتيجية",
    description: "خطط بذكاء ونافس على السيطرة",
    players: "2–4",
    duration: "45 د",
    age: "+10",
    price: "25,000",
    image: metropolysImage,
  },
  {
    id: "mafia",
    name: "مافيا",
    englishName: "Mafia",
    category: "ألعاب سهرة",
    description: "خداع وتحقيق ومواجهات بين الأصدقاء",
    players: "6–12",
    duration: "30 د",
    age: "+10",
    price: "25,000",
    image: mafiaImage,
  },
  {
    id: "catan",
    name: "كاتان",
    englishName: "Catan",
    category: "استراتيجية",
    description: "اجمع الموارد وابنِ مستعمرتك",
    players: "3–4",
    duration: "60 د",
    age: "+10",
    price: "55,000",
    image: catanImage,
  },
  {
    id: "deception",
    name: "ديسبشن",
    englishName: "Deception",
    category: "ألعاب سهرة",
    description: "اكتشف الحقيقة قبل فوات الأوان",
    players: "4–12",
    duration: "30 د",
    age: "+14",
    price: "30,000",
    image: deceptionImage,
  },
];
