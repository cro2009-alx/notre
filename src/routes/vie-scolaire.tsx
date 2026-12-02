import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, VisitBand } from "@/components/site";
import { PHOTOS } from "@/lib/photos";

export const Route = createFileRoute("/vie-scolaire")({
  head: () => ({
    meta: [
      { title: "Vie scolaire · Notre Dame de la Patience" },
      { name: "description", content: "Une journée à Notre Dame : accueil, classe, récréation et activités." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Vie scolaire · Notre Dame de la Patience" },
      { property: "og:description", content: "Les petits moments qui font grandir, les souvenirs qui restent." },
    ],
  }),
  component: Vie,
});

const STEPS: [string, string, string, { src: string; alt: string }][] = [
  ["Le matin", "Se retrouver", "L’accueil, les premiers sourires et une nouvelle journée qui commence.", PHOTOS.classe2],
  ["En classe", "Découvrir & apprendre", "Lire, écrire, poser des questions : chaque découverte ouvre un nouveau chemin.", PHOTOS.cours],
  ["La récréation", "Partager & s’épanouir", "Des jeux, des amitiés et une pause pour repartir avec énergie.", PHOTOS.classe1],
  ["Les activités", "Explorer ensemble", "Sport, culture et sorties pédagogiques : apprendre aussi au-delà de la classe.", PHOTOS.sport],
];

function Vie() {
  return (
    <>
      <PageIntro eyebrow="Au fil de la journée" title={<>Une journée à <span className="font-serif font-normal italic">Notre Dame</span></>} sub="Les petits moments qui font grandir, les souvenirs qui restent." />
      <section className="mx-auto grid max-w-[1180px] items-center gap-8 px-5 py-10 md:grid-cols-2"><img src={PHOTOS.salle.src} alt={PHOTOS.salle.alt} className="aspect-[4/3] w-full rounded-md object-cover shadow-feature" /><div><p className="eyebrow">Ensemble, chaque jour</p><h2 className="mt-3 font-serif text-4xl">Bien plus qu’une salle de classe.</h2><p className="mt-5 leading-relaxed text-muted-foreground">Une question posée, un exercice compris, un moment partagé : apprendre se vit aussi dans les échanges. De la classe aux activités, la journée rassemble les découvertes et les liens qui font grandir.</p><p className="mt-5 border-l-2 border-gold pl-4 font-serif text-2xl italic">Apprendre. Partager. S’épanouir.</p></div></section>
      <ol className="mx-auto grid max-w-[1180px] gap-5 px-5 pb-10 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(([w, t, d, ph], i) => (
          <li key={t}>
            <img src={ph.src} alt={ph.alt} loading="lazy" className="aspect-[4/5] w-full rounded-md object-cover" />
            <p className="mt-4 text-xs text-accent">0{i + 1} · {w}</p>
            <h3 className="mt-2 text-xl font-bold">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </li>
        ))}
      </ol>
      <p className="mx-auto max-w-[1180px] px-5 pb-12 md:pb-16 text-xs text-muted-foreground">Présentation indicative · Déroulement à confirmer avec l’école.</p>
      <VisitBand />
    </>
  );
}
