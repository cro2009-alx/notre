import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Globe, GraduationCap, Heart, Monitor } from "lucide-react";
import { ArrowLink, Eyebrow, LEVELS, VisitBand } from "@/components/site";
import { FOUNDER, PHOTOS } from "@/lib/photos";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Notre Dame de la Patience · Complexe scolaire à Sèmè-Podji" },
      { name: "description", content: "Maternelle, primaire, collège et lycée à Sèmè-Podji. Les premiers pas, les grandes ambitions." },
      { property: "og:title", content: "Notre Dame de la Patience · Sèmè-Podji" },
      { property: "og:description", content: "Les premiers pas. Les grandes ambitions. Maternelle au lycée." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SLIDES = [
  { src: "/images/eleves.jpg", alt: "Élèves de l’école", label: "Grandir ensemble" },
  { src: "/images/batiment.jpg", alt: "Bâtiment de l’école", label: "Un lieu pour apprendre" },
  { ...PHOTOS.classe1, label: "La curiosité en action" },
  { ...PHOTOS.classe2, label: "Chaque jour, progresser" },
];

function Index() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <section className="home-cover" aria-label="L’école en images">
        {SLIDES.map((s, k) => (
          <img key={s.src} src={s.src} alt={s.alt} aria-hidden={k !== i} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto flex h-full max-w-[1180px] flex-col justify-center px-5 text-primary-foreground animate-fade-up">
          <p className="text-[0.65rem] uppercase tracking-wide">Complexe scolaire · Sèmè-Podji</p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.1] md:text-7xl">Notre Dame<br />de la Patience<span className="text-accent">.</span></h1>
          <p className="mt-6 text-xl sm:text-2xl">Les premiers pas.</p>
          <p className="font-serif text-3xl italic md:text-4xl">Les grandes ambitions.</p>
          <div className="mt-8 flex flex-wrap items-center gap-8">
            <ArrowLink to="/formations" variant="coral">Découvrir nos formations</ArrowLink>
            <Link to="/galerie" className="inline-flex items-center gap-2 text-sm">Visiter l’école <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-4 mx-auto flex max-w-[1180px] items-end justify-between gap-3 px-5 text-xs text-primary-foreground">
          <div className="min-w-0"><p className="hidden sm:block">Maternelle · Primaire · Collège · Lycée</p><p className="mt-2 text-gold">{SLIDES[i]?.label}</p></div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-4">
          <p className="font-serif text-3xl italic">« L'Homme et tout l'Homme »</p>
          <p className="hidden text-xs uppercase md:block">Apprendre. Grandir. Devenir.</p>
        </div>
      </section>

      <div className="school-facts"><div><strong>23 ans</strong><span>au service de l’éducation</span></div><div><strong>4 cycles</strong><span>de la maternelle au lycée</span></div><div><strong>5 séries</strong><span>A · B · C · D · G</span></div><div><strong>Une ambition</strong><span>L’Homme et tout l’Homme</span></div></div>

      <section className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 py-12 md:py-16 md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative">
          <div className="absolute -bottom-4 -left-4 h-full w-full rounded-md border-2 border-gold" />
          <img src={FOUNDER} alt="Le fondateur du Complexe Scolaire Notre Dame de la Patience" className="relative aspect-[4/5] w-full rounded-md object-cover shadow-feature" />
        </div>
        <div>
          <Eyebrow>Le mot du fondateur</Eyebrow>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl leading-tight">23 ans au service<br /><span className="italic text-primary">de l’excellence.</span></h2>
          <p className="mt-8 border-l-2 border-accent pl-6 text-lg leading-relaxed">
            « Depuis 23 ans, le Complexe Scolaire Notre Dame de la Patience est un établissement de premier plan alliant excellence académique et éducation holistique et équilibrée, de la maternelle au lycée. Nous nous engageons à offrir un environnement d’apprentissage moderne et stimulant, basé sur des méthodes d’enseignement innovantes et des valeurs éducatives fortes, pour permettre à nos élèves d’atteindre l’excellence et le leadership dans leur parcours scolaire. »
          </p>
          <p className="mt-6 font-serif text-xl italic text-muted-foreground">— Le Fondateur</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 py-12 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Un parcours, toutes les possibilités</Eyebrow>
            <h2 className="mt-5 text-4xl sm:text-5xl font-bold leading-tight">Grandir ici.<br /><span className="text-muted-foreground">Aller plus loin.</span></h2>
          </div>
          <ArrowLink to="/formations">Nos formations</ArrowLink>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEVELS.map((l) => (
            <div key={l.id} className={`${l.bg} flex min-h-[320px] flex-col rounded-md p-6 transition-transform hover:-translate-y-1`}>
              <span className="text-xs">{l.n}</span>
              <GraduationCap className="mt-6 h-8 w-8" />
              <p className="mt-8 text-sm">{l.tag}</p>
              <h3 className="mt-3 text-2xl font-bold">{l.name}</h3>
              <div className="mt-5 flex flex-wrap gap-2 text-xs">{l.classes.map((c) => <span key={c} className="border-b border-foreground pb-1">{c}</span>)}</div>
              <a href={`/formations#${l.id}`} className="mt-auto inline-flex items-center gap-3 pt-8 text-sm font-medium text-primary">Explorer <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          ))}
        </div>
      </section>

      <section className="relative flex h-[420px] items-end overflow-hidden">
        <img src="/images/batiment.jpg" alt="Le bâtiment du Complexe Notre Dame de la Patience" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative w-full px-5 pb-16 text-primary-foreground md:px-20">
          <Eyebrow className="text-gold">Un lieu pour grandir</Eyebrow>
          <h2 className="mt-6 text-4xl sm:text-5xl font-bold leading-tight">Votre école.<br />Votre prochain chapitre.</h2>
          <div className="mt-6"><ArrowLink to="/galerie" variant="solid">Découvrir nos locaux</ArrowLink></div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 py-12 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Bien plus que des cours</Eyebrow>
            <h2 className="mt-5 text-4xl sm:text-5xl font-bold leading-tight">Apprendre.<br /><span className="text-muted-foreground">Et s’épanouir.</span></h2>
          </div>
          <ArrowLink to="/vie-scolaire">La vie à l’école</ArrowLink>
        </div>
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [BookOpen, "Des bases solides", "De la lecture au baccalauréat."],
            [Globe, "L’ouverture au monde", "Anglais dès le primaire."],
            [Monitor, "Le numérique", "Informatique au secondaire."],
            [Heart, "Grandir ensemble", "Sport, culture et sorties."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof BookOpen;
            return (
              <div key={t as string} className="border-t border-border pt-7">
                <I className="h-6 w-6 text-accent" />
                <h3 className="mt-8 text-lg font-bold">{t as string}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{d as string}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-mint py-12 md:py-16 text-center">
        <Eyebrow>Ce site est aussi un merci</Eyebrow>
        <h2 className="mt-6 font-serif text-4xl sm:text-5xl">Pour avoir cru en nous.</h2>
        <p className="mx-auto mt-6 max-w-md leading-7">À cette école qui nous a soutenus et accompagnés : toute notre reconnaissance.</p>
        <div className="mt-6"><ArrowLink to="/notre-ecole" variant="text">Notre histoire, notre hommage</ArrowLink></div>
      </section>

      <section className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-6 px-5 py-10">
        <div>
          <Eyebrow>Rentrée 2026 – 2027</Eyebrow>
          <h2 className="mt-4 font-serif text-4xl">Et si tout commençait ici ?</h2>
        </div>
        <ArrowLink to="/contact" variant="solid">Inscrire mon enfant</ArrowLink>
      </section>
      <VisitBand />
    </>
  );
}
