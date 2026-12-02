import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useState, type FormEvent } from "react";
import { MapPin, Phone, ArrowUpRight, CalendarCheck, ShieldCheck, MessageCircle } from "lucide-react";
import { Eyebrow, PageIntro, waLink } from "@/components/site";
import { CONTACTS, phoneLabel, phoneLink } from "@/lib/contacts";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Inscription & contact · Notre Dame de la Patience" },
      { name: "description", content: "Demande d’inscription rentrée 2026 – 2027 envoyée directement à l’école sur WhatsApp, frais de scolarité par classe. Agongo, Sèmè-Podji." },
      { property: "og:title", content: "Inscription · Notre Dame de la Patience" },
      { property: "og:description", content: "Inscrivez votre enfant en quelques secondes et consultez les frais de scolarité." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

/* ---------- Données : frais de scolarité ---------- */
type Cycle = "Maternelle" | "Primaire" | "Collège" | "Lycée";
type Tarif = { classe: string; cycle: Cycle; t1: number; t2: number; t3: number; td: boolean };

const T = (classe: string, cycle: Cycle, t1: number, t2: number, t3: number, td = false): Tarif => ({ classe, cycle, t1, t2, t3, td });

const TARIFS: Tarif[] = [
  T("Maternelle (toutes sections)", "Maternelle", 25000, 25000, 15000),
  T("CI", "Primaire", 25000, 20000, 15000),
  T("CP", "Primaire", 25000, 25000, 15000),
  T("CE1 et CE2", "Primaire", 30000, 25000, 15000, true),
  T("CM1 et CM2", "Primaire", 35000, 25000, 15000, true),
  T("6ème", "Collège", 45000, 40000, 20000),
  T("5ème", "Collège", 50000, 45000, 20000, true),
  T("4ème", "Collège", 55000, 50000, 20000, true),
  T("3ème", "Collège", 60000, 60000, 15000, true),
  T("2nde A, B, C, D, G", "Lycée", 60000, 55000, 20000),
  T("1ère A, B, C, D", "Lycée", 65000, 65000, 20000, true),
  T("1ère G", "Lycée", 75000, 75000, 15000, true),
  T("Terminales A, B, C, D, G", "Lycée", 75000, 75000, 15000, true),
];

const CYCLES: Cycle[] = ["Maternelle", "Primaire", "Collège", "Lycée"];
const ECHEANCES = ["15 juin – 15 sept.", "15 nov.", "15 janv."];

const total = (t: Tarif) => t.t1 + t.t2 + t.t3;
const money = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0F`;

const field = "mt-2 min-w-0 w-full rounded-sm border border-input bg-card px-4 py-3 outline-none focus:border-primary";

/* ---------- Page ---------- */
function Contact() {
  const [f, setF] = useState({ enfant: "", classe: "", parent: "", tel: "", msg: "" });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const sel = TARIFS.find((t) => t.classe === f.classe) ?? TARIFS[0];
  const pick = (classe: string) => setF((s) => ({ ...s, classe }));
  const pickCycle = (c: Cycle) => pick(TARIFS.find((t) => t.cycle === c)!.classe);

  const goInscription = (classe: string) => {
    pick(classe);
    document.getElementById("inscription")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Bonjour, je souhaite inscrire mon enfant.\nEnfant : ${f.enfant}\nClasse souhaitée : ${f.classe}\nParent : ${f.parent}\nTéléphone : ${f.tel}${f.msg ? `\nMessage : ${f.msg}` : ""}`;
    window.open(waLink(text), "_blank");
  };

  const sum = total(sel);

  return (
    <>
      <PageIntro eyebrow="Scolarité & contact" title={<>Rencontrons-nous.<br /><span className="font-serif italic">Construisons la suite.</span></>} sub="Inscription, scolarité, orientation : les bons interlocuteurs pour votre famille." />

      {/* ===== Inscription ===== */}
      <section id="inscription" className="mx-auto grid max-w-[1180px] scroll-mt-28 gap-8 px-5 py-12 md:grid-cols-2">
        <div className="min-w-0 animate-fade-up">
          <Eyebrow>Rentrée 2026 – 2027</Eyebrow>
          <h2 className="mt-4 text-4xl font-medium">Demande d'<span className="font-serif italic">inscription</span></h2>
          <p className="mt-6 text-xl">Inscrivez votre enfant en quelques secondes.</p>
          <p className="mt-4 text-muted-foreground">Votre demande est préparée sur WhatsApp. Envoyez le message à l’école pour échanger sur l’inscription de votre enfant.</p>
          <a href={phoneLink(CONTACTS[0].phone)} className="mt-6 flex items-center gap-2 text-sm font-medium text-primary"><Phone className="h-4 w-4" /> Secrétariat · {phoneLabel(CONTACTS[0].phone)}</a>
          <div className="mt-8 border-l-2 border-gold pl-5"><p className="font-serif text-2xl">Un premier échange, un parcours à construire.</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Précisez la classe souhaitée et vos questions. Pour la scolarité, les documents d’inscription ou les modalités de paiement, contactez le service concerné ci-dessous.</p></div>
          <a href="#scolarite" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4">Voir les frais de scolarité par classe</a>
        </div>
        <form onSubmit={submit} className="min-w-0 space-y-5 rounded-md border border-border bg-card p-5 sm:p-8 shadow-feature">
          <label className="block text-sm">Nom de l'enfant<input required value={f.enfant} onChange={set("enfant")} className={field} /></label>
          <label className="block text-sm">Classe souhaitée
            <select required value={f.classe} onChange={set("classe")} className={field}>
              <option value="">Choisir…</option>
              {TARIFS.map((t) => <option key={t.classe}>{t.classe}</option>)}
            </select>
          </label>
          <label className="block text-sm">Nom du parent<input required value={f.parent} onChange={set("parent")} className={field} /></label>
          <label className="block text-sm">Téléphone du parent<input required type="tel" value={f.tel} onChange={set("tel")} className={field} /></label>
          <label className="block text-sm">Message (facultatif)<textarea rows={3} value={f.msg} onChange={set("msg")} className={field} /></label>
          <Button type="submit" className="min-h-12 h-auto w-full whitespace-normal py-3">Préparer ma demande sur WhatsApp <ArrowUpRight className="shrink-0" /></Button>
        </form>
      </section>

      {/* ===== Frais de scolarité : simulateur ===== */}
      <section id="scolarite" className="scroll-mt-24 py-14 md:py-20">
        <div className="mx-auto max-w-[1180px] px-5">
          <Eyebrow>Rentrée 2026 – 2027</Eyebrow>
          <h2 className="mt-4 font-serif text-5xl leading-tight text-primary md:text-6xl">Frais de <span className="italic">scolarité</span></h2>
          <p className="mt-4 max-w-[56ch] text-lg text-muted-foreground">Choisissez une classe : le total et les trois versements s’affichent. Ils se reportent aussi dans votre demande d’inscription.</p>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_1fr]">
            {/* Choix du cycle et de la classe */}
            <div className="min-w-0 rounded-md border border-border bg-card p-5 shadow-feature sm:p-7">
              <p className="text-sm font-semibold text-primary">1. Le cycle</p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {CYCLES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={sel.cycle === c}
                    onClick={() => pickCycle(c)}
                    className={`rounded-sm border px-3 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${sel.cycle === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-primary hover:border-primary"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <p className="mt-7 text-sm font-semibold text-primary">2. La classe</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {TARIFS.filter((t) => t.cycle === sel.cycle).map((t) => (
                  <button
                    key={t.classe}
                    type="button"
                    aria-pressed={sel.classe === t.classe}
                    onClick={() => pick(t.classe)}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${sel.classe === t.classe ? "border-primary bg-primary text-primary-foreground" : "border-primary/25 bg-card text-primary hover:border-primary"}`}
                  >
                    {t.classe}
                  </button>
                ))}
              </div>

              <div className="mt-8 space-y-3 text-sm text-muted-foreground">
                <p className="flex items-start gap-2"><CalendarCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Payer la première tranche tôt garantit une place.</p>
                <p className="flex items-start gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {sel.td ? "Travaux dirigés sans frais complémentaires dans cette classe." : "Les travaux dirigés sans frais complémentaires concernent CE1, CE2, CM1, CM2, 5ème, 4ème, 3ème, 1ère et Tle."}
                </p>
              </div>
            </div>

            {/* Résultat */}
            <div className="min-w-0 rounded-md bg-primary p-6 text-primary-foreground shadow-feature sm:p-8" aria-live="polite">
              <p className="text-sm opacity-80">{sel.classe}</p>
              <p className="mt-3 font-serif text-6xl leading-none sm:text-7xl">{money(sum)}</p>
              <p className="mt-2 text-sm opacity-80">pour l’année, en trois versements</p>

              {/* Barre proportionnelle des trois tranches */}
              <div className="mt-8 flex h-3 w-full gap-1 overflow-hidden rounded-full bg-white/15" role="img" aria-label="Répartition des trois versements">
                {[sel.t1, sel.t2, sel.t3].map((v, i) => (
                  <div key={i} className="h-full bg-white transition-[flex-grow] duration-500 motion-reduce:transition-none" style={{ flexGrow: v, opacity: 1 - i * 0.3 }} />
                ))}
              </div>

              <ol className="mt-5 grid grid-cols-3 gap-3">
                {[sel.t1, sel.t2, sel.t3].map((v, i) => (
                  <li key={i} className="min-w-0 border-t border-white/30 pt-3">
                    <p className="text-xs opacity-75">Tranche {i + 1}</p>
                    <p className="mt-1 text-base font-semibold sm:text-lg">{money(v)}</p>
                    <p className="mt-1 text-xs opacity-75">{ECHEANCES[i]}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={() => goInscription(sel.classe)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-white px-5 py-3 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  Inscrire en {sel.classe.split(" ")[0]} <ArrowUpRight className="h-4 w-4" />
                </button>
                <a target="_blank" rel="noreferrer" href={waLink(`Bonjour, je souhaite des précisions sur les frais de scolarité pour la classe : ${sel.classe}.`)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-white/50 px-5 py-3 text-sm font-medium transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  <MessageCircle className="h-4 w-4" /> Poser une question
                </a>
              </div>
            </div>
          </div>

          {/* Tableau complet */}
          <details open className="mt-10 rounded-md border border-border bg-card shadow-feature">
            <summary className="cursor-pointer select-none px-5 py-4 font-serif text-2xl text-primary sm:px-7">Comparer toutes les classes</summary>
            <div className="overflow-x-auto px-2 pb-4 sm:px-4">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-primary text-primary">
                    <th scope="col" className="px-3 py-3 font-semibold">Classe</th>
                    <th scope="col" className="px-3 py-3 font-semibold">15 juin – 15 sept.</th>
                    <th scope="col" className="px-3 py-3 font-semibold">15 nov.</th>
                    <th scope="col" className="px-3 py-3 font-semibold">15 janv.</th>
                    <th scope="col" className="px-3 py-3 text-right font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {CYCLES.map((c) => (
                    <Fragment key={c}>
                      <tr>
                        <th scope="rowgroup" colSpan={5} className="bg-secondary px-3 py-2 text-xs font-semibold text-primary">{c}</th>
                      </tr>
                      {TARIFS.filter((t) => t.cycle === c).map((t) => {
                        const on = sel.classe === t.classe;
                        return (
                          <tr key={t.classe} className={`border-b border-border transition-colors ${on ? "bg-primary text-primary-foreground" : "hover:bg-secondary/60"}`}>
                            <th scope="row" className="px-3 py-3 font-serif text-lg font-normal">
                              <button type="button" onClick={() => pick(t.classe)} aria-pressed={on} className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{t.classe}</button>
                            </th>
                            <td className="px-3 py-3">{money(t.t1)}</td>
                            <td className="px-3 py-3">{money(t.t2)}</td>
                            <td className="px-3 py-3">{money(t.t3)}</td>
                            <td className="px-3 py-3 text-right font-semibold">{money(total(t))}</td>
                          </tr>
                        );
                      })}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </details>

          <p className="mt-4 max-w-3xl text-sm italic text-muted-foreground">Garantissez une place en payant plus tôt la première tranche. Travaux dirigés sans frais complémentaires en CE1, CE2, CM1, CM2, 5ème, 4ème, 3ème, 1ère et Tle.</p>
        </div>
      </section>

      {/* ===== Contacts ===== */}
      <section id="contacts" className="scroll-mt-28 bg-secondary py-12">
        <div className="mx-auto max-w-[1180px] px-5">
          <Eyebrow>À votre écoute</Eyebrow>
          <h2 className="mt-3 font-serif text-4xl">Le bon contact, pour chaque question.</h2>
          <div className="mt-8 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {CONTACTS.map((contact) => <a key={contact.name} href={phoneLink(contact.phone)} className="contact-row group"><div className="min-w-0"><h3 className="font-bold">{contact.name}</h3><p className="mt-1 text-sm text-muted-foreground">{phoneLabel(contact.phone)}</p></div><Phone className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:-rotate-12" /></a>)}
          </div>
        </div>
      </section>

      {/* ===== Accès ===== */}
      <section id="acces" className="scroll-mt-24 bg-mint py-20">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-5 md:grid-cols-2">
          <div>
            <Eyebrow>Nous trouver</Eyebrow>
            <h2 className="mt-4 text-4xl font-medium">Venez nous <span className="font-serif italic">rendre visite</span></h2>
            <p className="mt-6 flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" /> Agongo, Sèmè-Podji — derrière la gare OCBN</p>
            <p className="mt-2 text-muted-foreground">BP 02 Sèmè-Podji</p>
            <a target="_blank" rel="noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=Gare%20OCBN%20Agongo%2C%20S%C3%A8m%C3%A8-Podji%2C%20B%C3%A9nin" className="mt-6 inline-block rounded-sm bg-primary px-5 py-3 text-sm text-primary-foreground">Obtenir l'itinéraire</a>
          </div>
          <iframe title="Carte" className="h-80 w-full rounded-md border border-border" loading="lazy" src="https://maps.google.com/maps?q=Gare%20OCBN%20Agongo%2C%20S%C3%A8m%C3%A8-Podji%2C%20B%C3%A9nin&z=15&output=embed" />
        </div>
      </section>
    </>
  );
}