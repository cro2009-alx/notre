import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { BookOpen, ChevronDown, Flag } from "lucide-react";
import { Eyebrow, LEVELS, VisitBand } from "@/components/site";
import { PHOTOS } from "@/lib/photos";
import { BacSeries } from "@/components/bac-series";

export const Route = createFileRoute("/formations")({
  head: () => ({
    meta: [
      { title: "Nos formations · Notre Dame de la Patience" },
      { name: "description", content: "De la maternelle au lycée : parcours, classes et séries du BAC A, B, C, D, G à Sèmè-Podji." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Nos formations · Notre Dame de la Patience" },
      { property: "og:description", content: "Maternelle, primaire, collège et lycée : grandir ici, aller plus loin." },
    ],
  }),
  component: Formations,
});

/* ---------- Photos ---------- */
const P = PHOTOS as unknown as Record<string, { src: string }>;
const photoFor = (id: string) =>
  (id === "maternelle" ? P.cours : id === "primaire" ? P.classe1 : id === "college" ? P.classe2 : P.salle).src;
const HERO_PHOTO = (P.ecole ?? P.facade ?? P.salle).src;

/* Hauteur des cadres : l'enfant grandit de la maternelle au lycée */
const FRAME_H = [340, 400, 460, 520];

/* ---------- Hooks ---------- */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
}

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids.join("|")]);
  return active;
}

function useProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const v = (window.innerHeight * 0.5 - r.top) / r.height;
      setP(Math.min(1, Math.max(0, v)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return { ref, p };
}

/* ---------- Une étape du parcours ---------- */
type Level = (typeof LEVELS)[number];

function Step({ l, i, last }: { l: Level; i: number; last: boolean }) {
  const { ref, seen } = useReveal<HTMLDivElement>();
  const flip = i % 2 === 1;
  return (
    <article id={l.id} className="fp-step scroll-mt-32 grid items-end gap-8 py-12 md:grid-cols-12 md:gap-12 md:py-16">
      <div
        ref={ref}
        className={`fp-frame md:col-span-6 ${flip ? "md:order-2" : ""} ${seen ? "is-in" : ""}`}
        style={{ ["--h" as string]: `${FRAME_H[i] ?? 480}px` }}
      >
        <img src={photoFor(l.id)} alt={`Élèves de ${l.name} à Notre Dame de la Patience`} loading="lazy" />
        <span className="fp-tag">{l.tag}</span>
      </div>

      <div className={`md:col-span-6 ${flip ? "md:order-1" : ""}`}>
        <h2 className="font-serif text-5xl leading-none text-primary md:text-6xl">{l.name}</h2>

        <p className="mt-6 text-sm font-semibold text-primary/80">Classes proposées</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {l.classes.map((c: string) => (
            <span key={c} className="fp-chip">{c}</span>
          ))}
        </div>

        <div className="mt-7">
          <p className="flex items-center gap-2 text-sm font-semibold text-primary">
            <BookOpen className="h-4 w-4" /> Les apprentissages essentiels
          </p>
          <p className="mt-2 max-w-[56ch] text-lg leading-relaxed text-foreground/85">{l.desc}</p>
        </div>

        <div className="fp-goal mt-6">
          <p className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Flag className="h-4 w-4" /> L’objectif du cycle
          </p>
          <p className="mt-1 font-serif text-2xl leading-snug text-primary">{l.goal}</p>
        </div>

        {last && (
          <a href="#series" className="fp-cta mt-7">
            Choisir sa série <ChevronDown className="h-4 w-4" />
          </a>
        )}
      </div>
    </article>
  );
}

/* ---------- Page ---------- */
function Formations() {
  const ids = LEVELS.map((l) => l.id);
  const active = useScrollSpy(ids);
  const { ref: pathRef, p } = useProgress<HTMLDivElement>();

  return (
    <>
      <style>{CSS}</style>

      {/* ===== Entrée : photo de l'école + 4 accès ===== */}
      <header className="fp-hero">
        <img src={HERO_PHOTO} alt="L’école Notre Dame de la Patience à Sèmè-Podji" />
        <div className="fp-hero-shade" />
        <div className="relative mx-auto flex min-h-[460px] max-w-[1180px] flex-col justify-end px-5 pb-28 pt-24 md:min-h-[560px]">
          <h1 className="font-serif text-6xl leading-[0.95] text-white md:text-8xl">Nos formations</h1>
          <p className="mt-5 max-w-[46ch] text-lg text-white/90 md:text-xl">
            De la maternelle au BAC, un seul parcours pour grandir ici et aller plus loin.
          </p>
        </div>
      </header>

      {/* ===== Quatre accès, collants au défilement ===== */}
      <nav aria-label="Cycles" className="fp-nav">
        <ul className="mx-auto grid max-w-[1180px] grid-cols-2 gap-2 px-5 md:grid-cols-4 md:gap-3">
          {LEVELS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={`fp-access ${active === l.id ? "is-active" : ""}`} aria-current={active === l.id ? "true" : undefined}>
                <span className="font-serif text-2xl">{l.name}</span>
                <span className="text-xs opacity-75">
                  {l.classes[0]} à {l.classes[l.classes.length - 1]}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ===== Le parcours : une toise qui grandit ===== */}
      <section className="fp-sky">
        <div ref={pathRef} className="relative mx-auto max-w-[1180px] px-5 py-8 md:py-14 lg:pl-24">
          <div className="fp-rule" aria-hidden="true">
            <div className="fp-rule-fill" style={{ height: `${p * 100}%` }} />
            {LEVELS.map((l, i) => (
              <span
                key={l.id}
                className={`fp-mark ${active === l.id || ids.indexOf(active) > i ? "is-on" : ""}`}
                style={{ top: `${(i / (LEVELS.length - 1)) * 92 + 2}%` }}
              >
                {i + 1}
              </span>
            ))}
          </div>

          {LEVELS.map((l, i) => (
            <Step key={l.id} l={l} i={i} last={i === LEVELS.length - 1} />
          ))}
        </div>
      </section>

      {/* ===== Lycée : choisir sa série ===== */}
      <section id="series" className="fp-series scroll-mt-24">
        <div className="mx-auto max-w-[1180px] px-5 py-14 md:py-20">
          <Eyebrow>Le prochain chapitre</Eyebrow>
          <h2 className="mt-4 font-serif text-5xl leading-tight text-primary md:text-6xl">Choisir sa série</h2>
          <p className="mt-4 max-w-[52ch] text-lg text-foreground/80">
            Cinq séries, A, B, C, D et G, pour des ambitions différentes. Ouvrez une série pour voir les matières, les débouchés et le profil adapté.
          </p>

          <div className="fp-read mt-10">
            <BacSeries />
          </div>

          <p className="mt-8 max-w-3xl text-xs text-foreground/70">
            Repères d’orientation, non programmes officiels de l’école. L’admission dans le supérieur dépend de la série, des notes, des places et parfois d’un concours. Les options A et G proposées sont à confirmer au secrétariat.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-primary">
            <a className="underline underline-offset-4" target="_blank" rel="noreferrer" href="https://enseignementsuperieur.gouv.bj/uploads/document_actualite/4fa961e0a40ad936d2999887d6721e15.pdf">Guide officiel du Bénin ↗</a>
            <a className="underline underline-offset-4" target="_blank" rel="noreferrer" href="https://orientation.bj/series/">Repères des séries ↗</a>
            <a className="underline underline-offset-4" target="_blank" rel="noreferrer" href="https://esepleberger.com/nos-formations/">Formations ESEP Le Berger ↗</a>
          </div>
        </div>
      </section>

      <VisitBand />
    </>
  );
}

/* ---------- Styles ---------- */
const CSS = `
.fp-sky,.fp-series{--sky:#dff1fa;--sky2:#eef8fd;--green:#0b4a3a;
  background:linear-gradient(180deg,var(--sky) 0%,var(--sky2) 55%,var(--sky) 100%)}
.fp-series{background:linear-gradient(180deg,var(--sky) 0%,#f4fbfe 100%)}

/* Hero */
.fp-hero{position:relative;overflow:hidden;background:#0b4a3a}
.fp-hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.fp-hero-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,74,58,.15) 0%,rgba(11,74,58,.55) 60%,rgba(11,74,58,.9) 100%)}

/* Navigation des cycles */
.fp-nav{position:sticky;top:0;z-index:30;margin-top:-72px;padding-bottom:12px}
.fp-nav ul{list-style:none}
.fp-access{display:flex;flex-direction:column;gap:2px;padding:14px 16px;border-radius:14px;
  background:rgba(255,255,255,.94);color:#0b4a3a;box-shadow:0 8px 24px -12px rgba(11,74,58,.45);
  border:1px solid rgba(11,74,58,.08);transition:background .25s,color .25s,transform .25s}
.fp-access:hover{transform:translateY(-2px)}
.fp-access.is-active{background:#0b4a3a;color:#fff}
.fp-access:focus-visible,.fp-cta:focus-visible{outline:3px solid #0b4a3a;outline-offset:3px}

/* Toise : règle verticale qui se remplit */
.fp-rule{position:absolute;left:28px;top:40px;bottom:40px;width:3px;border-radius:3px;background:rgba(11,74,58,.15);display:none}
@media(min-width:1024px){.fp-rule{display:block}}
.fp-rule-fill{position:absolute;left:0;top:0;width:100%;background:#0b4a3a;border-radius:3px;transition:height .15s linear}
.fp-mark{position:absolute;left:50%;transform:translate(-50%,-50%);width:34px;height:34px;border-radius:50%;
  display:grid;place-items:center;font:600 14px/1 var(--font-sans,system-ui);
  background:#fff;color:#0b4a3a;border:2px solid rgba(11,74,58,.25);transition:all .3s}
.fp-mark.is-on{background:#0b4a3a;color:#fff;border-color:#0b4a3a}

/* Photos en arche : la hauteur grandit à chaque cycle */
.fp-frame{position:relative;height:min(var(--h),70vw);min-height:260px;
  border-radius:999px 999px 20px 20px;overflow:hidden;background:#cfe6f1;
  box-shadow:0 30px 60px -30px rgba(11,74,58,.5)}
.fp-frame img{width:100%;height:100%;object-fit:cover;clip-path:inset(100% 0 0 0);transform:scale(1.08);
  transition:clip-path 1.1s cubic-bezier(.2,.7,.2,1),transform 1.4s cubic-bezier(.2,.7,.2,1)}
.fp-frame.is-in img{clip-path:inset(0 0 0 0);transform:scale(1)}
.fp-tag{position:absolute;left:0;bottom:0;padding:10px 18px;background:#0b4a3a;color:#fff;font-size:14px;border-top-right-radius:14px}

/* Texte */
.fp-chip{padding:6px 14px;border-radius:999px;background:#fff;color:#0b4a3a;font-size:14px;border:1px solid rgba(11,74,58,.18)}
.fp-goal{padding:18px 20px;background:rgba(255,255,255,.82);border-left:3px solid #0b4a3a;border-radius:0 12px 12px 0}
.fp-cta{display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border-radius:999px;background:#0b4a3a;color:#fff;font-weight:600;transition:transform .25s}
.fp-cta:hover{transform:translateY(-2px)}

/* Zone de lecture des séries */
.fp-read{background:rgba(255,255,255,.92);border-radius:20px;padding:clamp(16px,3vw,32px);
  border:1px solid rgba(11,74,58,.1);color:#10261f;box-shadow:0 24px 50px -30px rgba(11,74,58,.4)}

html{scroll-behavior:smooth}
@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .fp-frame img{transition:none;clip-path:none;transform:none}
  .fp-rule-fill,.fp-mark,.fp-access,.fp-cta{transition:none}
}
`;