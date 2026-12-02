import classe1 from "@/assets/classe1.jpg.asset.json";
import classe2 from "@/assets/classe2.jpg.asset.json";
import cours from "@/assets/cours.jpg.asset.json";
import salle from "@/assets/salle.jpg.asset.json";
import sport from "@/assets/sport.png.asset.json";
import fondateur from "@/assets/fondateur.png.asset.json";

export const FOUNDER = fondateur.url;
export const PHOTOS = {
  classe1: { src: classe1.url, alt: "Élèves concentrés en classe" },
  classe2: { src: classe2.url, alt: "Élèves en uniforme pendant un cours" },
  cours: { src: cours.url, alt: "Un professeur accompagne un élève" },
  salle: { src: salle.url, alt: "Salle de classe du secondaire" },
  sport: { src: sport.url, alt: "Séance de sport sur le terrain" },
};
export const GALLERY = [
  { src: "/images/batiment.jpg", alt: "Le Complexe Notre Dame de la Patience" },
  PHOTOS.classe1, PHOTOS.cours, PHOTOS.salle, PHOTOS.sport, PHOTOS.classe2,
  { src: "/images/esep.jpg", alt: "École Supérieure ESEP – Le Berger" },
];
