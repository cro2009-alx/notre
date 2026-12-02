import { createFileRoute } from "@tanstack/react-router";
import { FOUNDER } from "@/lib/photos";
import { PageIntro, SchoolValues, Eyebrow, VisitBand } from "@/components/site";

export const Route = createFileRoute("/notre-ecole")({
  head: () => ({
    meta: [
      { title: "Notre école · Notre Dame de la Patience" },
      { name: "description", content: "Une école, une maison de confiance, membre du Groupe Scolaire et Universitaire « Bon Berger »." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Notre école · Notre Dame de la Patience" },
      { property: "og:description", content: "Une école. Une maison de confiance." },
    ],
  }),
  component: Ecole,
});

function Ecole() {
  return (
    <>
      <PageIntro eyebrow="Nous connaître" title={<>Une école.<br /><span className="text-muted-foreground">Une maison de confiance.</span></>} />
      <section className="mx-auto grid max-w-[1180px] items-center gap-8 px-5 pt-10 pb-12 md:pb-16 md:grid-cols-2">
        <img src="/images/batiment.jpg" alt="Le Complexe Scolaire Notre Dame de la Patience" className="aspect-[4/3] w-full rounded-md object-cover shadow-feature" />
        <div><Eyebrow>Notre identité</Eyebrow><h2 className="mt-3 font-serif text-4xl">Une histoire de transmission.</h2><p className="mt-5 text-xl leading-relaxed">Notre Dame de la Patience appartient au Groupe Scolaire et Universitaire « Bon Berger », à Agongo, Sèmè-Podji.</p><p className="mt-4 leading-relaxed text-muted-foreground">De la maternelle au lycée, l’école accompagne les premiers apprentissages et les grandes ambitions. Son engagement associe excellence académique et développement de la personne.</p></div>
      </section>
      <SchoolValues />
      <section className="mx-auto grid max-w-[1180px] items-center gap-8 px-5 py-12 md:grid-cols-[0.65fr_1fr]"><img src={FOUNDER} alt="Le fondateur de Notre Dame de la Patience" loading="lazy" className="aspect-[4/5] w-full max-w-sm rounded-md object-cover" /><div><Eyebrow>Le mot du fondateur</Eyebrow><h2 className="mt-3 font-serif text-4xl">23 ans au service de l’excellence.</h2><p className="mt-5 border-l-2 border-accent pl-5 leading-relaxed">« Depuis 23 ans, le Complexe Scolaire Notre Dame de la Patience est un établissement de premier plan alliant excellence académique et éducation holistique et équilibrée, de la maternelle au lycée. Nous nous engageons à offrir un environnement d’apprentissage moderne et stimulant, basé sur des méthodes d’enseignement innovantes et des valeurs éducatives fortes, pour permettre à nos élèves d’atteindre l’excellence et le leadership dans leur parcours scolaire. »</p></div></section>
      <section className="bg-mint py-12 md:py-16 text-center">
        <h2 className="font-serif text-4xl sm:text-5xl italic">« L'Homme et tout l'Homme »</h2>
        <p className="mx-auto mt-6 max-w-xl leading-7 px-5">Ce site est un hommage à cette école qui nous a soutenus et accompagnés. Pour la confiance, pour le soutien et pour tout ce qui nous fait grandir : merci.</p>
      </section>
      <VisitBand />
    </>
  );
}
