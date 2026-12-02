import { useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Compass, Heart } from "lucide-react";

type Serie = {
  k: string; t: string; tag: string;
  learn: string[]; learnNote: string;
  after: string[]; esep: string[];
  forYou: string; tip: string;
};

// Sources : orientation.bj/series, guide officiel de l'enseignement supérieur du Bénin, esepleberger.com/nos-formations
const SERIES: Serie[] = [
  { k: "A", t: "Lettres & sciences humaines", tag: "Comprendre les idées et les cultures",
    learn: ["Français et littérature", "Philosophie", "Langues vivantes (anglais, espagnol, allemand)", "Histoire-géographie"],
    learnNote: "Analyser un texte, argumenter, rédiger et communiquer. Au Bénin, la série A se décline en A1 (lettres-langues) et A2 (lettres-sciences humaines) ; l’option proposée est à confirmer auprès de l’école.",
    after: ["Lettres modernes et langues étrangères", "Droit et sciences politiques", "Journalisme et communication", "Sociologie, psychologie, histoire", "Enseignement et traduction"],
    esep: ["Droit Public / Droit Privé des Affaires", "Communication et Relations Internationales", "Gestion des Ressources Humaines"],
    forYou: "Vous aimez lire, écrire, débattre et apprendre les langues. La curiosité et l’expression sont vos points forts.",
    tip: "Renforcez votre expression écrite et orale, lisez beaucoup et comparez les conditions d’accès des filières qui vous intéressent." },
  { k: "B", t: "Économie & sciences sociales", tag: "Décrypter la société et l’économie",
    learn: ["Économie générale", "Mathématiques appliquées", "Sociologie et sciences sociales", "Histoire-géographie", "Philosophie et langues"],
    learnNote: "Comprendre le fonctionnement des marchés, des entreprises et des politiques publiques, et savoir lire des chiffres et des graphiques.",
    after: ["Sciences économiques et gestion", "Banque, finance et assurance", "Commerce et marketing", "Administration publique", "Droit des affaires"],
    esep: ["Finance, Comptabilité et Audit", "Banque Finance et Assurance", "Informatique de Gestion", "Transport et Logistique"],
    forYou: "L’actualité économique vous intéresse, vous aimez les chiffres sans vouloir faire uniquement des mathématiques.",
    tip: "Suivez l’actualité économique du Bénin et de la sous-région et soignez vos notes de mathématiques." },
  { k: "C", t: "Mathématiques & sciences physiques", tag: "Imaginer les solutions de demain",
    learn: ["Mathématiques (coefficient le plus fort)", "Physique et chimie", "Sciences de la vie et de la Terre", "Philosophie, français et anglais"],
    learnNote: "La série la plus exigeante en raisonnement : démontrer, modéliser, résoudre des problèmes complexes. Elle ouvre le plus grand nombre de portes.",
    after: ["Écoles d’ingénieurs et polytechniques", "Informatique et télécommunications", "Mathématiques, physique, statistiques", "Médecine et pharmacie", "Architecture, finance et actuariat"],
    esep: ["Système Informatique et Logiciels", "Réseau Informatique et Télécommunication", "Électronique", "Télécommunication"],
    forYou: "Vous aimez les mathématiques, la logique et les défis. Vous êtes rigoureux et persévérant face aux exercices difficiles.",
    tip: "Travaillez régulièrement les exercices et préparez tôt les concours d’entrée aux grandes écoles." },
  { k: "D", t: "Sciences de la vie & de la Terre", tag: "Explorer le vivant et son environnement",
    learn: ["Sciences de la vie et de la Terre (SVT)", "Physique et chimie", "Mathématiques", "Philosophie, français et anglais"],
    learnNote: "Comprendre le corps humain, les êtres vivants, l’agriculture et l’environnement par l’observation et l’expérimentation.",
    after: ["Médecine, pharmacie et odontologie", "Sciences infirmières et obstétricales", "Agronomie et sciences de l’environnement", "Biologie, biochimie", "Informatique et télécommunications"],
    esep: ["Informatique de Gestion", "Télécommunication", "Finance, Comptabilité et Audit", "Électronique"],
    forYou: "Le vivant, la santé et la nature vous passionnent. Vous aimez observer, comprendre et expérimenter.",
    tip: "Les filières de santé sont très sélectives : visez d’excellentes notes en SVT et en physique-chimie." },
  { k: "G", t: "Techniques de gestion", tag: "Comprendre le fonctionnement de l’entreprise",
    learn: ["Comptabilité générale et analytique", "Économie et droit", "Techniques commerciales", "Mathématiques financières", "Bureautique et informatique"],
    learnNote: "Une série technique et concrète. Au Bénin : G1 (techniques administratives), G2 (techniques quantitatives de gestion / comptabilité), G3 (techniques commerciales). L’option proposée est à confirmer auprès de l’école.",
    after: ["Comptabilité, audit et contrôle de gestion", "Commerce, marketing et vente", "Assistanat de direction et secrétariat", "Banque et assurance", "Création d’entreprise"],
    esep: ["Finance, Comptabilité et Audit (G2, G3)", "Marketing Communication et Commerce", "Assistanat de Direction", "Entrepreneuriat et Gestion des Projets"],
    forYou: "Vous voulez apprendre un savoir-faire utile très vite et vous vous voyez travailler en entreprise ou créer la vôtre.",
    tip: "Faites des stages pendant les vacances : l’expérience terrain compte beaucoup dans ces métiers." },
];

const SHORT: Record<string, string> = {
  A: "Lettres", B: "Économie", C: "Maths & physique", D: "Sciences du vivant", G: "Gestion",
};

export function BacSeries() {
  const [k, setK] = useState<string>("A");
  const index = SERIES.findIndex((s) => s.k === k);
  const s = SERIES[index];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowRight" ? 1 : -1) + SERIES.length) % SERIES.length;
    setK(SERIES[next].k);
    document.getElementById(`tab-${SERIES[next].k}`)?.focus();
  };

  return (
    <div className="bac-series text-foreground">
      {/* Sélecteur : une touche par série */}
      <div role="tablist" aria-label="Séries du BAC" className="grid grid-cols-5 gap-2 sm:gap-3">
        {SERIES.map((x) => {
          const on = x.k === k;
          return (
            <button
              key={x.k}
              id={`tab-${x.k}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`serie-${x.k}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setK(x.k)}
              onKeyDown={onKeyDown}
              className={`flex min-w-0 flex-col items-center rounded-xl border px-1 py-3 transition-all duration-300 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:py-4 ${
                on
                  ? "-translate-y-1 border-primary bg-primary text-primary-foreground shadow-[0_14px_28px_-14px_rgba(11,74,58,0.8)]"
                  : "border-primary/20 bg-card text-primary hover:border-primary"
              }`}
            >
              <span className="font-serif text-4xl leading-none sm:text-5xl">{x.k}</span>
              <span className="mt-2 hidden max-w-full truncate px-1 text-xs sm:block">{SHORT[x.k]}</span>
            </button>
          );
        })}
      </div>

      {/* Panneau de la série choisie */}
      <div key={s.k} id={`serie-${s.k}`} role="tabpanel" aria-labelledby={`tab-${s.k}`} className="animate-fade-up mt-8">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-b border-primary/20 pb-5">
          <div className="min-w-0">
            <p className="font-serif text-4xl leading-tight text-primary sm:text-5xl">Terminale {s.k}</p>
            <p className="mt-1 text-lg text-foreground/80">{s.t}</p>
          </div>
          <p className="font-serif text-xl italic text-primary/90">{s.tag}</p>
        </div>

        <div className="mt-8 grid gap-10 md:grid-cols-3">
          <section aria-labelledby={`l-${s.k}`}>
            <h4 id={`l-${s.k}`} className="flex items-center gap-3 text-lg font-bold"><BookOpen className="h-5 w-5 text-accent" /> Ce que vous apprenez</h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.learn.map((x) => <li key={x} className="rounded-full border border-primary/20 bg-secondary/60 px-3 py-1.5 text-sm">{x}</li>)}
            </ul>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{s.learnNote}</p>
          </section>

          <section aria-labelledby={`a-${s.k}`}>
            <h4 id={`a-${s.k}`} className="flex items-center gap-3 text-lg font-bold"><Compass className="h-5 w-5 text-accent" /> Après le BAC</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {s.after.map((x) => <li key={x} className="border-l-2 border-primary/40 pl-3 leading-6">{x}</li>)}
            </ul>
            <p className="mt-6 text-sm font-bold">Exemples à ESEP Le Berger</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {s.esep.map((x) => <li key={x} className="rounded-sm bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">{x}</li>)}
            </ul>
          </section>

          <section aria-labelledby={`f-${s.k}`}>
            <h4 id={`f-${s.k}`} className="flex items-center gap-3 text-lg font-bold"><Heart className="h-5 w-5 text-accent" /> Est-ce fait pour vous ?</h4>
            <p className="mt-4 font-serif text-xl leading-snug text-primary">{s.forYou}</p>
            <p className="mt-6 text-sm font-bold">Le bon réflexe</p>
            <p className="mt-2 text-sm leading-7">{s.tip}</p>
            <Link to="/contact" hash="contacts" className="mt-6 inline-flex items-center gap-3 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              Parler de mon orientation <ArrowUpRight className="h-4 w-4" />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}