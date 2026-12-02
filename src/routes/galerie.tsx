import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Eyebrow, VisitBand } from "@/components/site";
import { GALLERY } from "@/lib/photos";

export const Route = createFileRoute("/galerie")({
  head: () => ({
    meta: [
      { title: "Nos locaux · Notre Dame de la Patience" },
      { name: "description", content: "Les murs qui nous ont vus grandir : photos du Complexe Notre Dame de la Patience, des classes et des activités." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Nos locaux · Notre Dame de la Patience" },
      { property: "og:description", content: "Les murs qui nous ont vus grandir." },
    ],
  }),
  component: Galerie,
});

function Galerie() {
  const loop = [...GALLERY, ...GALLERY];
  return (
    <>
      <PageIntro eyebrow="Nos locaux" title={<>Les murs qui nous ont <span className="font-serif font-normal italic">vus grandir</span></>} />
      <section className="overflow-hidden py-8">
        <div className="flex w-max gap-5 animate-marquee hover:[animation-play-state:paused]">
          {loop.map((p, i) => (
            <figure key={i} className="w-[300px] shrink-0 sm:w-[380px]">
              <img src={p.src} alt={p.alt} className="aspect-[4/3] w-full rounded-md object-cover" />
              <figcaption className="mt-3 text-sm text-muted-foreground">{p.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <div className="mx-auto max-w-[1180px] px-5 pb-7"><Eyebrow>La vie en images</Eyebrow><h2 className="mt-3 font-serif text-4xl">Des lieux. Des visages. Des souvenirs.</h2><p className="mt-3 max-w-xl text-muted-foreground">En classe, sur le terrain ou autour de l’école : des instants qui donnent un visage à notre quotidien.</p></div>
      <section className="mx-auto grid max-w-[1180px] gap-5 px-5 pb-12 md:pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY.map((p, index) => (
          <figure key={p.src} className="overflow-hidden"><img src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full rounded-md object-cover transition-transform hover:scale-[1.02]" /><figcaption className="flex items-start gap-3 border-b border-border py-4 text-sm"><span className="text-accent">0{index + 1}</span>{p.alt}</figcaption></figure>
        ))}
      </section>
      <VisitBand />
    </>
  );
}
