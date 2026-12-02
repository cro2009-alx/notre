import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACTS, phoneLabel, phoneLink } from "@/lib/contacts";
import guide from "@/assets/eleve-guide.png.asset.json";

export const WHATSAPP = "2290197873801";
export const waLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

const NAV = [
  { to: "/", label: "Accueil" },
  { to: "/formations", label: "Nos formations" },
  { to: "/contact", label: "Scolarité & inscription" },
  { to: "/galerie", label: "Nos locaux" },
  { to: "/vie-scolaire", label: "La vie à l’école" },
  { to: "/notre-ecole", label: "Nous connaître" },
  { to: "/contact", label: "Contact & accès", hash: "acces" },
] as const;

/* Liens affichés directement dans la barre (desktop). Tous les liens restent dans le menu. */
const INLINE_NAV = [
  { to: "/formations", label: "Nos formations" },
  { to: "/contact", label: "Scolarité & inscription" },
  { to: "/vie-scolaire", label: "La vie à l’école" },
  { to: "/notre-ecole", label: "Nous connaître" },
] as const;

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

export function ArrowLink({ to, children, variant = "outline" }: { to: string; children: ReactNode; variant?: "outline" | "solid" | "coral" | "text" }) {
  const styles = {
    outline: "border border-border bg-card px-4 py-2 text-foreground hover:border-primary",
    solid: "bg-primary px-8 py-2.5 text-primary-foreground hover:bg-primary/90",
    coral: "bg-accent px-4 py-3 text-accent-foreground hover:bg-accent/90",
    text: "text-primary hover:underline",
  }[variant];
  return (
    <Link to={to} className={`inline-flex items-center gap-3 rounded-sm text-sm font-medium transition-colors ${styles}`}>
      {children} <ArrowUpRight className="h-4 w-4" />
    </Link>
  );
}

const navLink =
  "relative py-2 text-[15px] font-medium text-foreground/80 transition-colors hover:text-primary " +
  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-primary " +
  "after:transition-transform after:duration-300 hover:after:scale-x-100 motion-reduce:after:transition-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

function Header() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const phone = CONTACTS[0].phone;

  return (
    <header className="sticky top-0 z-40">
      {/* Barre d'information (md et plus) : se replie au défilement */}
      <div
        className={`hidden overflow-hidden bg-primary text-primary-foreground transition-[max-height,opacity] duration-300 motion-reduce:transition-none md:block ${
          compact ? "max-h-0 opacity-0" : "max-h-11 opacity-100"
        }`}
      >
        <div className="mx-auto flex h-11 max-w-[1180px] items-center justify-between gap-4 px-5 text-[13px]">
          <p className="flex items-center gap-2 opacity-90"><MapPin className="h-3.5 w-3.5" /> Agongo, Sèmè-Podji, Bénin</p>
          <p className="hidden font-medium lg:block">Inscriptions ouvertes pour la rentrée 2026 – 2027</p>
          <a href={phoneLink(phone)} className="flex items-center gap-2 opacity-90 transition-opacity hover:opacity-100">
            <Phone className="h-3.5 w-3.5" /> Secrétariat {phoneLabel(phone)}
          </a>
        </div>
      </div>

      {/* Barre principale (le flou est sur ce bloc, pas sur <header>, pour ne pas casser le menu plein écran) */}
      <div className={`border-b border-border bg-background/90 backdrop-blur-md transition-shadow duration-300 ${compact ? "shadow-[0_10px_30px_-18px_rgba(11,74,58,0.5)]" : ""}`}>
        <div
          className={`mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 transition-[height] duration-300 motion-reduce:transition-none md:flex md:justify-between md:gap-6 ${
            compact ? "h-16" : "h-[84px]"
          }`}
        >
          <Link to="/" className="flex min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" aria-label="Notre Dame de la Patience, accueil">
            <img
              src="/images/logo.jpg"
              alt="Logo Notre Dame de la Patience"
              className={`rounded-full object-cover transition-[width,height] duration-300 motion-reduce:transition-none ${compact ? "h-10 w-10" : "h-12 w-12"}`}
            />
            <span className="leading-tight">
              <span className="block text-lg font-medium tracking-wide">NOTRE DAME</span>
              <span className="block text-xs font-medium">DE LA PATIENCE</span>
            </span>
          </Link>

          <nav aria-label="Navigation rapide" className="hidden items-center gap-8 lg:flex">
            {INLINE_NAV.map((n) => (
              <Link key={n.label} to={n.to} className={navLink} activeProps={{ className: "text-primary after:scale-x-100" }}>
                {n.label}
              </Link>
            ))}
          </nav>

          <span className="hidden items-center gap-2 text-sm text-muted-foreground md:flex lg:hidden"><MapPin className="h-4 w-4" /> Sèmè-Podji, Bénin</span>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              hash="inscription"
              className="group hidden items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_8px_20px_-10px_rgba(11,74,58,0.8)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex"
            >
              Inscription
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Button variant="outline" size="icon" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(true)} className="h-11 w-11">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50">
          <div aria-hidden="true" onClick={() => setOpen(false)} className="absolute inset-0 bg-foreground/40" />
          <aside aria-label="Navigation principale" className="absolute right-0 top-0 z-10 flex h-full w-full max-w-md flex-col overflow-y-auto bg-card px-6 py-6 shadow-feature animate-slide-in">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-serif text-lg font-semibold">Notre Dame de la Patience</p>
                <p className="mt-6 font-serif text-3xl text-muted-foreground">Complexe scolaire · Sèmè-Podji</p>
              </div>
              <Button variant="outline" size="icon" aria-label="Fermer" onClick={() => setOpen(false)} className="h-8 w-8 shrink-0 border-gold"><X className="h-4 w-4" /></Button>
            </div>
            <nav className="mt-10 flex flex-col">
              {NAV.map((n, i) => (
                <Link key={n.label} to={n.to} {...("hash" in n ? { hash: n.hash } : {})} onClick={() => setOpen(false)}
                  className={`group flex items-center gap-5 border-b border-border py-5 text-lg transition-colors hover:text-primary ${i === NAV.length - 1 ? "text-accent" : ""}`}>
                  <span className="text-[0.65rem] text-muted-foreground">0{i + 1}</span>
                  <span className="flex-1">{n.label}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              ))}
            </nav>
            <div className="mt-auto pt-10 text-sm text-muted-foreground">
              <p>Agongo, Sèmè-Podji — derrière la gare OCBN</p>
              <a href={phoneLink(CONTACTS[0].phone)} className="mt-2 block">Secrétariat · {phoneLabel(CONTACTS[0].phone)}</a>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 md:grid-cols-3">
        <div>
          <p className="font-serif text-4xl leading-tight">Notre Dame<br />de la Patience.</p>
          <p className="mt-4 text-sm">« L'Homme et tout l'Homme »</p>
        </div>
        <div className="space-y-3 text-sm">
          <p className="mb-5 text-base">Rencontrons-nous</p>
          <p>Agongo, Sèmè-Podji — derrière la gare OCBN</p>
          <p>csndpatience22@gmail.com</p>
          <a href={phoneLink(CONTACTS[0].phone)} className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0" /> Secrétariat · {phoneLabel(CONTACTS[0].phone)}</a>
          <a href={phoneLink(CONTACTS[5].phone)} className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0" /> Secondaire · {phoneLabel(CONTACTS[5].phone)}</a>
          <Link to="/contact" hash="contacts" className="inline-flex items-center gap-2 text-gold">Tous les contacts <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="space-y-3 text-sm">
          <p className="mb-5 text-base">Explorer</p>
          {NAV.slice(1).map((n) => <Link key={n.label} to={n.to} className="block hover:text-gold">{n.label}</Link>)}
        </div>
      </div>
      <div className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-2 border-t border-gold px-5 py-6 text-xs">
        <span>Groupe Scolaire et Universitaire « Bon Berger »</span>
        <span>Avec gratitude, pour celles et ceux qui nous font grandir.</span>
      </div>
    </footer>
  );
}

function Guide() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("guide-seen")) return;
    const t = setTimeout(() => setShow(true), 1200);
    const h = setTimeout(() => { setShow(false); sessionStorage.setItem("guide-seen", "1"); }, 22000);
    return () => { clearTimeout(t); clearTimeout(h); };
  }, []);
  if (!show) return null;
  return (
    <div className="guide-scene animate-fade-up" role="status">
      <img src={guide.url} alt="Élève guide qui salue" className="guide-character animate-wave" />
      <div className="speech-bubble">
        <Button variant="ghost" size="icon" aria-label="Fermer le message de bienvenue" onClick={() => { setShow(false); sessionStorage.setItem("guide-seen", "1"); }} className="absolute right-1 top-1 h-7 w-7 text-muted-foreground"><X className="h-4 w-4" /></Button>
        <p className="font-bold">Bonjour et bienvenue !</p>
        <p className="mt-2 text-sm leading-relaxed">Bienvenue sur le site du Complexe Scolaire Notre Dame de la Patience. Découvrez nos formations, nos locaux, nos activités et apprenez à nous connaître.</p>
      </div>
    </div>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="school-content">{children}</main>
      <Footer />
      <Guide />
      <a href={waLink("Bonjour Notre Dame de la Patience, j'aimerais avoir des informations.")} target="_blank" rel="noreferrer" aria-label="Écrire à l'école sur WhatsApp"
        className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full border-2 border-gold bg-primary text-primary-foreground shadow-feature">
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}

export function PageIntro({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: ReactNode }) {
  return (
    <section className="page-cover">
      <img src="/images/batiment.jpg" alt="Le bâtiment de Notre Dame de la Patience" className="page-cover-photo" />
      <div className="page-cover-shade" />
      <div className="relative mx-auto max-w-[1180px] px-5 py-12 text-primary-foreground animate-fade-up">
        <p className="mb-8 flex flex-wrap items-center gap-2 text-xs"><Link to="/">Notre Dame de la Patience</Link><span className="text-gold">/</span>{eyebrow}</p>
        <Eyebrow className="text-gold">{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-4xl font-medium leading-tight sm:text-5xl md:text-6xl">{title}</h1>
        {sub && <p className="mt-5 max-w-xl text-primary-foreground/90">{sub}</p>}
      </div>
    </section>
  );
}

export function SchoolValues() {
  return (
    <section className="values-band">
      <div className="mx-auto max-w-[1180px] px-5 py-12">
        <Eyebrow>Notre engagement</Eyebrow>
        <h2 className="mt-3 font-serif text-4xl">Apprendre avec exigence. Grandir avec confiance.</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ["01", "Des bases solides", "De la lecture au baccalauréat, chaque étape prépare la suivante. Comprendre, s’exercer et progresser : un parcours qui se construit dans la durée."],
            ["02", "Un esprit ouvert", "L’anglais dès le primaire et l’informatique au secondaire ouvrent de nouvelles perspectives. La curiosité donne du sens à ce que l’on apprend."],
            ["03", "L’Homme et tout l’Homme", "Les connaissances vont de pair avec l’autonomie, le respect et la vie en groupe. Le sport et la culture ont aussi leur place dans le parcours de l’élève."],
          ].map(([n, title, text]) => <div key={n} className="border-t-2 border-gold pt-5"><span className="font-serif text-3xl text-accent">{n}</span><h3 className="mt-3 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}
        </div>
      </div>
    </section>
  );
}

export function VisitBand() {
  return (
    <section className="visit-band">
      <div className="mx-auto grid max-w-[1180px] items-center gap-6 px-5 py-10 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0"><Eyebrow className="text-gold">Faisons connaissance</Eyebrow><h2 className="mt-3 font-serif text-4xl">Le prochain chapitre commence ici.</h2><p className="mt-3 text-sm text-primary-foreground/80">Agongo, Sèmè-Podji — derrière la gare OCBN</p></div>
        <ArrowLink to="/contact" variant="coral">Rencontrer l’école</ArrowLink>
      </div>
    </section>
  );
}

export const LEVELS = [
  { id: "maternelle", n: "01", tag: "Les premières découvertes", name: "Maternelle", classes: ["Toutes sections"], bg: "bg-mint",
    desc: "Langage, éveil, premiers nombres et vie en groupe : apprendre en découvrant.", goal: "Développer l’autonomie et préparer l’entrée au primaire." },
  { id: "primaire", n: "02", tag: "Des bases pour la vie", name: "Primaire", classes: ["CI", "CP", "CE1", "CE2", "CM1", "CM2"], bg: "bg-sky",
    desc: "Lecture, expression écrite, calcul et découverte du monde. L’anglais est proposé dès le primaire.", goal: "Consolider les fondamentaux et préparer le CEP." },
  { id: "college", n: "03", tag: "Comprendre et progresser", name: "Collège", classes: ["6ème", "5ème", "4ème", "3ème"], bg: "bg-lilac",
    desc: "Français, mathématiques, langues, sciences et histoire-géographie. L’informatique complète les apprentissages au secondaire.", goal: "Préparer le BEPC et construire son choix de série au lycée." },
  { id: "lycee", n: "04", tag: "Choisir son avenir", name: "Lycée", classes: ["2nde A, B, C, D, G", "1ère A, B, C, D, G", "Terminale A, B, C, D, G"], bg: "bg-sand",
    desc: "Un parcours vers le baccalauréat, avec des séries littéraires, économiques, scientifiques et de gestion.", goal: "Préparer le BAC et une orientation réfléchie vers le supérieur." },
];