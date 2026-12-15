import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  Copy,
  Film,
  Github,
  Globe,
  Layers,
  Lock,
  Play,
  Puzzle,
  ShieldCheck,
  Sparkles,
  Terminal,
  Tv,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const DOCKER_SNIPPET = `git clone https://github.com/imLolloTv/oryven.git
cd oryven
cp .env.example .env
docker compose up -d`;

export function LandingPage() {
  const [lang, setLang] = useState<"it" | "en">("it");
  const [copied, setCopied] = useState(false);

  const isIt = lang === "it";

  const copySnippet = () => {
    void navigator.clipboard?.writeText(DOCKER_SNIPPET);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const features = [
    {
      icon: Tv,
      title: isIt ? "Tracking Film, Serie & Anime" : "Movies, TV & Anime Tracking",
      desc: isIt
        ? "Episodi, stagioni, NEXT UP intelligente, rewatch multipli, data personalizzata o sconosciuta e stato Dropped senza perdere lo storico."
        : "Episodes, seasons, smart NEXT UP, unlimited rewatches, custom or unknown dates, and Dropped status preserving history.",
    },
    {
      icon: BarChart3,
      title: isIt ? "Heatmap 52 Settimane & Analytics" : "52-Week Heatmap & Analytics",
      desc: isIt
        ? "Visualizza ore guardate, streak, giorni attivi, generi preferiti e obiettivi mensili o annuali in un'interfaccia cinematografica."
        : "Track hours watched, streaks, active days, top genres, and monthly or yearly goals in a cinematic UI.",
    },
    {
      icon: Lock,
      title: isIt ? "Self-Hosted & Privacy by Design" : "Self-Hosted & Privacy by Design",
      desc: isIt
        ? "Isolamento PostgreSQL Row-Level Security (RLS), login locale o OIDC/SSO, backup & restore JSON portabile e controllo totale dei tuoi dati."
        : "PostgreSQL Row-Level Security (RLS) isolation, local or OIDC/SSO login, portable JSON backup & restore, full data ownership.",
    },
    {
      icon: Puzzle,
      title: isIt ? "Ecosistema Plugin & API Keys" : "Plugin Ecosystem & API Keys",
      desc: isIt
        ? "Installa plugin esterni da GitHub o .zip, genera Personal API Key scoped per automazioni/MCP e ricevi notifiche PWA Push."
        : "Install external plugins from GitHub or .zip, create scoped Personal API Keys for automation/MCP, and get PWA Push notifications.",
    },
  ];

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-canvas/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/favicon.svg" alt="Oryven" className="h-8 w-8" />
            <span className="text-base font-semibold tracking-tight">Oryven</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === "it" ? "en" : "it"))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-surface px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              <Globe className="h-3.5 w-3.5" />
              {lang.toUpperCase()}
            </button>
            <a
              href="https://docs-oryven.nloreee.it/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Docs
            </a>
            <a
              href="https://github.com/imLolloTv/oryven"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <Link
              to="/demo"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent-active px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-accent"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              {isIt ? "Demo Live" : "Live Demo"}
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.16),transparent_60%)]" />
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-xs font-medium text-accent-hover">
            <Sparkles className="h-3.5 w-3.5" />
            {isIt
              ? "Open Source · Self-Hosted · PostgreSQL RLS · PWA"
              : "Open Source · Self-Hosted · PostgreSQL RLS · PWA"}
          </div>

          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-6xl">
            {isIt
              ? "Il tuo archivio cinematografico personale, veloce e privato."
              : "Your personal cinema & series archive, fast and private."}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {isIt
              ? "Traccia film, serie TV e anime, gestisci episodi e rewatch, scopri le tue statistiche annuali e condividi liste con la tua istanza — tutto self-hosted."
              : "Track movies, TV shows, and anime, log episodes and rewatches, explore your yearly stats, and share lists on your own instance — completely self-hosted."}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/demo"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-active px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(37,99,235,0.4)] transition-all hover:-translate-y-0.5 hover:bg-accent"
            >
              <Play className="h-4 w-4 fill-current" />
              {isIt ? "Esplora la Demo Interattiva" : "Explore Interactive Demo"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://docs-oryven.nloreee.it/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-hover"
            >
              <BookOpen className="h-4 w-4" />
              {isIt ? "Documentazione" : "Documentation"}
            </a>
            <a
              href="https://github.com/imLolloTv/oryven"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-hover"
            >
              <Github className="h-4 w-4" />
              {isIt ? "Codice su GitHub" : "View on GitHub"}
            </a>
          </div>

          {/* Interactive Browser Frame Preview */}
          <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-2xl border border-white/[0.1] bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-canvas-subtle px-4 py-2.5 text-xs text-ink-muted">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              </div>
              <span className="font-mono text-[11px]">oryven.app/demo</span>
              <Link to="/demo" className="text-accent-hover hover:underline">
                {isIt ? "Apri →" : "Open →"}
              </Link>
            </div>
            <div className="grid gap-4 p-6 text-left sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.08] bg-canvas-subtle p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded bg-accent/20 px-2 py-0.5 font-semibold text-accent-hover">
                    S01E04
                  </span>
                  <span className="text-ink-muted">3/5</span>
                </div>
                <div className="mt-2 font-semibold text-ink">Severance</div>
                <div className="text-xs text-ink-secondary">The You You Are</div>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-canvas-subtle p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-semibold text-emerald-400">
                    ★ 9.5/10
                  </span>
                  <span className="text-ink-muted">2× watches</span>
                </div>
                <div className="mt-2 font-semibold text-ink">Dune: Part Two</div>
                <div className="text-xs text-ink-secondary">2024 · 2h 46m</div>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-canvas-subtle p-4">
                <div className="flex items-center gap-1.5 text-xs text-amber-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>PostgreSQL RLS</span>
                </div>
                <div className="mt-2 font-semibold text-ink">
                  {isIt ? "100% Read-Only Demo" : "100% Read-Only Demo"}
                </div>
                <div className="text-xs text-ink-secondary">
                  {isIt ? "Zero backend · Caricamento istantaneo" : "Zero backend · Instant load"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {isIt ? "Progettato per chi ama davvero film e serie" : "Built for people who love film & TV"}
          </h2>
          <p className="mt-2 text-sm text-ink-secondary">
            {isIt
              ? "Interfaccia veloce, curata nei dettagli, senza pubblicità e senza vendor lock-in."
              : "Fast, crafted interface with zero ads and zero vendor lock-in."}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-2xl border border-white/[0.08] bg-surface p-6 transition-colors hover:border-white/[0.16]"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent-hover">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">{feat.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Self-Host Section */}
      <section className="border-t border-white/[0.06] bg-canvas-subtle/60">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-hover">
                <Terminal className="h-3.5 w-3.5" />
                Self-Host in 60s
              </div>
              <h2 className="mt-1 text-xl font-bold text-ink">
                {isIt ? "Pronto per Docker & Portainer" : "Ready for Docker & Portainer"}
              </h2>
            </div>
            <button
              type="button"
              onClick={copySnippet}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-hover"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? (isIt ? "Copiato" : "Copied") : isIt ? "Copia comando" : "Copy snippet"}
            </button>
          </div>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-white/[0.09] bg-canvas p-4 font-mono text-xs leading-relaxed text-ink-secondary">
            {DOCKER_SNIPPET}
          </pre>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] py-8 text-center text-xs text-ink-muted">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Film className="h-4 w-4 text-accent" />
            <span>Oryven · Open Source Media Archive</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/demo" className="hover:text-ink">
              Demo
            </Link>
            <a
              href="https://docs-oryven.nloreee.it/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink"
            >
              Docs
            </a>
            <a
              href="https://github.com/imLolloTv/oryven"
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink"
            >
              GitHub
            </a>
            <span className="inline-flex items-center gap-1">
              <Layers className="h-3.5 w-3.5" /> MIT / Self-Hosted
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
