import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Github,
  Play,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DEMO_MEDIA, generateDemoHeatmap } from "../data/demoData.ts";

const DOCKER_SNIPPET = `git clone https://github.com/imLolloTv/oryven.git
cd oryven
cp .env.example .env
docker compose up -d`;

const FEATURED_IDS = [
  "tv-severance",
  "movie-dune-2",
  "movie-interstellar",
  "movie-blade-runner-2049",
] as const;

const RLS_SNIPPET = `ALTER TABLE "media_activity" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "media_activity" FORCE ROW LEVEL SECURITY;

CREATE POLICY media_activity_isolation_policy ON "media_activity"
  USING (user_id = NULLIF(current_setting('app.current_user_id', true), '')::uuid);`;

const PLUGIN_MANIFEST_SNIPPET = `{
  "id": "oryven-plugin-ics-calendar",
  "version": "2.0.1",
  "sdkVersion": "0.2.0",
  "permissions": ["api.routes", "calendar.read", "library.read", "media.read", "ui.register"]
}`;

function formatRuntime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
}

export function LandingPage() {
  const [lang, setLang] = useState<"it" | "en">("it");
  const [copied, setCopied] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(FEATURED_IDS[0]);
  const [brokenPosters, setBrokenPosters] = useState<Record<string, boolean>>({});

  const isIt = lang === "it";

  const featuredItems = useMemo(
    () =>
      FEATURED_IDS.map((id) => DEMO_MEDIA.find((m) => m.id === id)).filter(
        (m): m is NonNullable<typeof m> => Boolean(m),
      ),
    [],
  );

  const activeItem = featuredItems.find((item) => item.id === selectedId) ?? featuredItems[0];

  const severance = DEMO_MEDIA.find((m) => m.id === "tv-severance");
  const severanceEpisodes = severance?.seasons?.[0]?.episodes ?? [];

  // Last 26 weeks (182 days) rendered in 26 columns x 7 rows for the landing cadence proof
  const heatmapWeeks = useMemo(() => {
    const allDays = generateDemoHeatmap();
    const recent = allDays.slice(-182);
    const weeks: Array<Array<{ dateKey: string; count: number }>> = [];
    for (let i = 0; i < recent.length; i += 7) {
      weeks.push(recent.slice(i, i + 7));
    }
    return weeks;
  }, []);

  const copySnippet = () => {
    void navigator.clipboard?.writeText(DOCKER_SNIPPET);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const activeWatchedCount =
    activeItem.seasons?.reduce(
      (sum, s) => sum + s.episodes.filter((ep) => ep.watched).length,
      0,
    ) ?? 0;
  const activeTotalCount =
    activeItem.seasons?.reduce((sum, s) => sum + s.episodes.length, 0) ?? 0;
  const activeNextEpisode = activeItem.seasons
    ?.flatMap((s) => s.episodes)
    .find((ep) => !ep.watched);

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      {/* Architectural Top Bar */}
      <header className="sticky top-0 z-30 border-b border-ink/[0.09] bg-canvas/92 backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-6xl items-center justify-between px-4 sm:px-8">
          <Link to="/" className="flex items-center gap-2.5 text-ink">
            <img src="/favicon.svg" alt="Oryven" width={28} height={28} className="h-7 w-7" />
            <span className="text-[15px] font-semibold tracking-tight">Oryven</span>
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
            <a
              href="https://docs-oryven.nloreee.it/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Docs</span>
            </a>
            <a
              href="https://github.com/imLolloTv/oryven"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
            >
              <Github className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === "it" ? "en" : "it"))}
              aria-label={isIt ? "Switch language to English" : "Cambia lingua in Italiano"}
              className="rounded-md border border-ink/[0.12] px-2 py-1 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:border-ink/[0.25] hover:text-ink"
            >
              {lang.toUpperCase()}
            </button>
            <Link
              to="/demo"
              className="ml-1 inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
            >
              <Play className="h-3 w-3 fill-current" />
              <span>{isIt ? "Demo" : "Demo"}</span>
            </Link>
          </nav>
        </div>
      </header>

      <main>
      {/* Asymmetric Cinema-Program Hero */}
      <section className="border-b border-ink/[0.09]">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-10 lg:py-20">
          {/* Left: Editorial Statement */}
          <div className="lg:col-span-7 lg:pt-4">
            <h1 className="font-display text-[3.1rem] leading-[0.98] font-normal tracking-[-0.02em] text-ink sm:text-[4.5rem] lg:text-[5.25rem]">
              {isIt ? (
                <>
                  Ogni film che hai visto.{" "}
                  <span className="italic text-accent">Sul tuo server.</span>
                </>
              ) : (
                <>
                  Every film you&apos;ve watched.{" "}
                  <span className="italic text-accent">On your own server.</span>
                </>
              )}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              {isIt
                ? "Oryven è un archivio self-hosted per film, serie TV e anime. Traccia episodi, rewatch, date di visione e statistiche su PostgreSQL, senza cloud obbligatori né profilazione."
                : "Oryven is a self-hosted archive for movies, TV shows, and anime. Track episodes, rewatches, watch dates, and yearly statistics on your own PostgreSQL instance, with zero cloud dependency."}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/demo"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{isIt ? "Apri la demo interattiva" : "Open interactive demo"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://docs-oryven.nloreee.it/guide/docker-deployment"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-ink/[0.14] bg-canvas-subtle px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink/[0.28] hover:bg-surface"
              >
                <span>{isIt ? "Installa con Docker" : "Deploy with Docker"}</span>
                <ArrowUpRight className="h-4 w-4 text-ink-muted" />
              </a>
            </div>

            {/* Grounded Architecture Telemetry Strip */}
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/[0.09] pt-6 sm:grid-cols-4">
              <div>
                <dt className="text-[11px] font-medium text-ink-muted">
                  {isIt ? "Isolamento dati" : "Data isolation"}
                </dt>
                <dd className="mt-1 font-mono text-xs font-medium text-ink tabular-nums">
                  PostgreSQL 18 RLS
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-ink-muted">
                  {isIt ? "Cataloghi" : "Metadata"}
                </dt>
                <dd className="mt-1 font-mono text-xs font-medium text-ink">TMDB + AniList</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-ink-muted">
                  {isIt ? "Estensibilità" : "Extensibility"}
                </dt>
                <dd className="mt-1 font-mono text-xs font-medium text-ink tabular-nums">
                  Plugin SDK 0.2.0
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-ink-muted">
                  {isIt ? "Licenza core" : "Core license"}
                </dt>
                <dd className="mt-1 font-mono text-xs font-medium text-ink">AGPL-3.0</dd>
              </div>
            </dl>
          </div>

          {/* Right: Live Screening Ledger (Interactive Archive Sheet) */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-ink/[0.12] bg-canvas-subtle">
              {/* Ledger Header */}
              <div className="flex items-center justify-between border-b border-ink/[0.09] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-state-emerald" />
                  <span className="font-mono text-[11px] text-ink-secondary">
                    {isIt ? "SCHEDA ARCHIVIO · DEMO" : "SCREENING LEDGER · DEMO"}
                  </span>
                </div>
                <Link
                  to={`/demo/media/${activeItem.id}`}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-accent transition-colors hover:text-accent-hover"
                >
                  <span>{isIt ? "Apri scheda" : "Inspect"}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>

              {/* Active Screening Card */}
              <div className="grid grid-cols-12 gap-4 p-4 sm:p-5">
                <div className="col-span-4">
                  <div
                    className={`aspect-[2/3] w-full overflow-hidden rounded-lg border border-ink/[0.1] bg-gradient-to-br ${activeItem.posterGradient}`}
                  >
                    {activeItem.posterUrl && !brokenPosters[activeItem.id] ? (
                      <img
                        src={activeItem.posterUrl}
                        alt={activeItem.title}
                        width={500}
                        height={750}
                        fetchPriority="high"
                        onError={() =>
                          setBrokenPosters((prev) => ({ ...prev, [activeItem.id]: true }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-end p-2.5">
                        <span className="font-display text-lg leading-tight text-ink">
                          {activeItem.title}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="col-span-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                        {activeItem.year} · {formatRuntime(activeItem.runtimeMinutes)}
                      </span>
                      {activeItem.rating !== null && (
                        <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                          {activeItem.rating.toFixed(1)}/10
                        </span>
                      )}
                    </div>

                    <h2 className="mt-1 font-display text-2xl leading-tight text-ink sm:text-[26px]">
                      {activeItem.title}
                    </h2>

                    <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-ink-secondary">
                      {activeItem.overview}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-ink/[0.08] pt-3">
                    {activeItem.mediaType === "tv_show" && activeNextEpisode ? (
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="font-mono text-[10px] text-ink-muted">NEXT UP</div>
                          <div className="mt-0.5 text-xs font-medium text-ink">
                            <span className="font-mono text-accent">
                              S{String(activeNextEpisode.seasonNumber).padStart(2, "0")}E
                              {String(activeNextEpisode.episodeNumber).padStart(2, "0")}
                            </span>{" "}
                            {activeNextEpisode.name}
                          </div>
                        </div>
                        <span className="font-mono text-[11px] text-ink-secondary tabular-nums">
                          {activeWatchedCount}/{activeTotalCount}
                        </span>
                      </div>
                    ) : activeItem.watchHistory.length > 0 ? (
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="font-mono text-[10px] text-ink-muted">
                            {isIt ? "ULTIMA VISIONE" : "LAST LOGGED"}
                          </div>
                          <div className="mt-0.5 text-xs text-ink">
                            {activeItem.watchHistory[0].notes ??
                              (isIt ? "Completato" : "Completed")}
                          </div>
                        </div>
                        <span className="font-mono text-[11px] text-state-emerald tabular-nums">
                          {activeItem.watchHistory.length}×
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono text-[10px] text-ink-muted">WATCHLIST</span>
                        <span className="font-mono text-[11px] text-ink-secondary">
                          {isIt ? "In coda" : "Queued"}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Contact-Sheet Selector Strip */}
              <div className="grid grid-cols-2 border-t border-ink/[0.09]">
                {featuredItems.map((item, idx) => {
                  const isActive = item.id === activeItem.id;
                  const isLeftCol = idx % 2 === 0;
                  const isTopRow = idx < 2;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`px-3.5 py-2.5 text-left transition-colors ${
                        isLeftCol ? "border-r border-ink/[0.07]" : ""
                      } ${isTopRow ? "border-b border-ink/[0.07]" : ""} ${
                        isActive
                          ? "bg-surface-elevated text-ink"
                          : "bg-canvas-subtle text-ink-muted hover:bg-surface hover:text-ink-secondary"
                      }`}
                    >
                      <div className="truncate text-xs font-medium">{item.title}</div>
                      <div className="mt-0.5 font-mono text-[10px] tabular-nums text-ink-secondary">
                        {item.year}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Technical Ledger (Distinct Proof per Capability) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">
            {isIt
              ? "Cosa c'è dentro un'istanza Oryven"
              : "What actually runs inside an Oryven instance"}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
            {isIt
              ? "Ogni vista è pensata per registrare la cronologia reale senza perdere rewatch, episodi speciali o controllo sui dati."
              : "Every screen is built around an append-only watch log so rewatches, special episodes, and ownership stay intact."}
          </p>
        </div>

        <div className="mt-12 divide-y divide-ink/[0.09] border-y border-ink/[0.09]">
          {/* Row 1: Episodic Tracking & Next Up */}
          <div className="grid gap-6 py-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h3 className="text-lg font-semibold tracking-tight text-ink">
                {isIt
                  ? "Episodi, rewatch multipli e Next Up"
                  : "Episodes, unlimited rewatches, and Next Up"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {isIt
                  ? "Segna singole puntate, intere stagioni o date parziali/sconosciute. La stagione 0 degli speciali resta esclusa dal completamento automatico, e lo stato Dropped conserva lo storico."
                  : "Log individual episodes, full seasons, or unknown watch dates. Season 0 specials stay out of automatic completion, and marking a show Dropped never erases what you already saw."}
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-lg border border-ink/[0.1] bg-canvas-subtle">
                <div className="flex items-center justify-between border-b border-ink/[0.08] px-4 py-2 font-mono text-[11px] text-ink-muted">
                  <span>SEVERANCE · SEASON 01</span>
                  <span className="tabular-nums text-ink-secondary">3 / 5 WATCHED</span>
                </div>
                <ul className="divide-y divide-ink/[0.06]">
                  {severanceEpisodes.map((ep) => {
                    const isNext = ep.episodeNumber === 4;
                    return (
                      <li
                        key={ep.id}
                        className={`flex items-center justify-between gap-3 px-4 py-2.5 text-xs ${
                          isNext ? "bg-accent/[0.08]" : ""
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`font-mono text-[11px] tabular-nums ${
                              isNext
                                ? "font-semibold text-accent"
                                : ep.watched
                                  ? "text-ink-muted"
                                  : "text-ink-secondary"
                            }`}
                          >
                            S01E{String(ep.episodeNumber).padStart(2, "0")}
                          </span>
                          <span
                            className={`truncate ${
                              ep.watched ? "text-ink-secondary" : "font-medium text-ink"
                            }`}
                          >
                            {ep.name}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] tabular-nums">
                          <span className="text-ink-muted">{ep.runtimeMinutes}m</span>
                          {ep.watched ? (
                            <span className="text-state-emerald">LOGGED</span>
                          ) : isNext ? (
                            <span className="rounded bg-accent px-1.5 py-0.5 text-[10px] font-semibold text-accent-ink">
                              NEXT UP
                            </span>
                          ) : (
                            <span className="text-ink-muted">QUEUED</span>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* Row 2: 52-Week Cadence & Goals */}
          <div className="grid gap-6 py-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h3 className="text-lg font-semibold tracking-tight text-ink">
                {isIt
                  ? "Ritmo annuale, streak e obiettivi"
                  : "Yearly watch cadence, streaks, and goals"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {isIt
                  ? "Ogni visione aggiorna in tempo reale ore totali, giorni attivi, obiettivi mensili o annuali e calendario delle uscite — esportabile in JSON portabile o via feed ICS."
                  : "Every logged watch updates total runtime, active days, monthly or yearly targets, and your release calendar — with portable JSON backup and RFC 5545 ICS feeds via the official plugin."}
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-ink/[0.1] bg-canvas-subtle p-4">
                <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-ink-muted">
                  <span>{isIt ? "ULTIME 26 SETTIMANE" : "LAST 26 WEEKS"}</span>
                  <span className="text-ink-secondary tabular-nums">148h · 22d streak</span>
                </div>
                <div
                  className="grid gap-1 overflow-x-auto pb-1"
                  style={{ gridTemplateColumns: `repeat(${heatmapWeeks.length}, minmax(0, 1fr))` }}
                  aria-label={isIt ? "Anteprima heatmap di visione" : "Watch cadence heatmap preview"}
                >
                  {heatmapWeeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-1">
                      {week.map((day) => {
                        const tone =
                          day.count === 0
                            ? "bg-surface"
                            : day.count === 1
                              ? "bg-accent/25"
                              : day.count === 2
                                ? "bg-accent/55"
                                : "bg-accent";
                        return (
                          <span
                            key={day.dateKey}
                            title={`${day.dateKey}: ${day.count}`}
                            className={`aspect-square w-full min-w-[8px] rounded-[2px] ${tone}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Multi-user PostgreSQL RLS & Auth */}
          <div className="grid gap-6 py-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h3 className="text-lg font-semibold tracking-tight text-ink">
                {isIt
                  ? "Multi-utente con isolamento a livello database"
                  : "Multi-user isolation enforced by PostgreSQL"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {isIt
                  ? "Autenticazione locale o OIDC PKCE, registrazioni aperte, su invito o con approvazione admin. Le librerie private sono protette da Row-Level Security su 15 tabelle e audit log completo."
                  : "Local credentials or OIDC PKCE, with open, invite-only, or admin-approval signups. Private libraries are isolated across 15 PostgreSQL RLS tables and backed by a full mutation audit log."}
              </p>
            </div>
            <div className="lg:col-span-7">
              <pre className="overflow-x-auto rounded-lg border border-ink/[0.1] bg-canvas-subtle p-4 font-mono text-xs leading-relaxed text-ink-subtle">
                <code>{RLS_SNIPPET}</code>
              </pre>
            </div>
          </div>

          {/* Row 4: Out-of-process Plugins */}
          <div className="grid gap-6 py-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h3 className="text-lg font-semibold tracking-tight text-ink">
                {isIt
                  ? "Plugin fuori processo con permessi dichiarati"
                  : "Out-of-process plugins with explicit permissions"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {isIt
                  ? "Installa plugin ufficiali o di terze parti da GitHub o archivio ZIP (Discord, Watch Providers, ICS Calendar, Wrapped). Ogni plugin gira isolato con token revocabili e permessi approvati dall'admin."
                  : "Install official or third-party plugins from GitHub or ZIP (Discord, Watch Providers, ICS Calendar, Wrapped). Each plugin runs out-of-process with revocable tokens and admin-approved scopes."}
              </p>
            </div>
            <div className="lg:col-span-7">
              <pre className="overflow-x-auto rounded-lg border border-ink/[0.1] bg-canvas-subtle p-4 font-mono text-xs leading-relaxed text-ink-subtle">
                <code>{PLUGIN_MANIFEST_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Self-Host Split */}
      <section className="border-t border-ink/[0.09] bg-canvas-subtle">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">
              {isIt ? "Su Docker Compose in un minuto" : "Up on Docker Compose in a minute"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {isIt
                ? "Un solo stack: API Hono, interfaccia React, background worker su PostgreSQL (nessun Redis richiesto in v1) e immagini pubblicate su GHCR."
                : "One stack: Hono API, React web client, PostgreSQL-backed job worker (no Redis needed in v1), and prebuilt GHCR images."}
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium">
              <a
                href="https://docs-oryven.nloreee.it/guide/docker-deployment"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-accent transition-colors hover:text-accent-hover"
              >
                <span>{isIt ? "Guida Docker & Portainer" : "Docker & Portainer guide"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://docs-oryven.nloreee.it/guide/configuration"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-ink"
              >
                <span>{isIt ? "Variabili .env" : ".env reference"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-ink/[0.12] bg-canvas">
              <div className="flex items-center justify-between border-b border-ink/[0.08] px-4 py-2">
                <span className="font-mono text-[11px] text-ink-muted">shell · docker compose</span>
                <button
                  type="button"
                  onClick={copySnippet}
                  className="inline-flex items-center gap-1.5 rounded px-2 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-state-emerald" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? (isIt ? "Copiato" : "Copied") : isIt ? "Copia" : "Copy"}</span>
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink">
                <code>{DOCKER_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-ink/[0.09] py-8 text-xs text-ink-muted">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-8">
          <div className="flex items-center gap-2.5">
            <img src="/favicon.svg" alt="" width={16} height={16} className="h-4 w-4" />
            <span className="text-ink-secondary">Oryven</span>
            <span>·</span>
            <span>AGPL-3.0 Core · Apache-2.0 Plugin SDK</span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/demo" className="transition-colors hover:text-ink">
              Demo
            </Link>
            <a
              href="https://docs-oryven.nloreee.it/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-ink"
            >
              Docs
            </a>
            <a
              href="https://github.com/imLolloTv/oryven"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-ink"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
