import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Film,
  Flame,
  FolderHeart,
  LayoutGrid,
  List,
  Play,
  Plus,
  Repeat,
  Star,
  Table2,
  Tv,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDemoToast } from "../components/DemoShell.tsx";
import {
  DEMO_COLLECTIONS,
  DEMO_MEDIA,
  type DemoMediaItem,
  DEMO_UPCOMING,
  generateDemoHeatmap,
} from "../data/demoData.ts";

function PosterCard({ item, rank }: { item: DemoMediaItem; rank?: number }) {
  const watchedEps =
    item.seasons?.flatMap((s) => s.episodes).filter((e) => e.watched).length ?? 0;
  const totalEps = item.seasons?.flatMap((s) => s.episodes).length ?? 0;

  return (
    <Link
      to={`/demo/media/${item.id}`}
      className="group relative block space-y-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <div
        className={`relative aspect-[2/3] overflow-hidden rounded-xl border border-white/[0.09] bg-gradient-to-br ${item.posterGradient} p-3 flex flex-col justify-between transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:border-white/[0.2]`}
      >
        <div className="flex items-start justify-between">
          {rank !== undefined ? (
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/75 text-[11px] font-bold text-white ring-1 ring-white/15">
              {rank}
            </span>
          ) : (
            <span className="rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-medium text-white/80 uppercase">
              {item.mediaType === "tv_show" ? "TV" : "Film"}
            </span>
          )}
          {item.rating && (
            <span className="inline-flex items-center gap-0.5 rounded bg-black/65 px-1.5 py-0.5 text-[10px] font-semibold text-amber-400">
              <Star className="h-2.5 w-2.5 fill-amber-400" />
              {item.rating}
            </span>
          )}
        </div>
        <div>
          <div className="text-sm font-bold leading-tight text-white">{item.title}</div>
          <div className="mt-0.5 text-[11px] text-white/60">{item.year}</div>
        </div>
      </div>
      <div>
        <div className="truncate text-sm font-medium text-ink group-hover:text-accent-hover">
          {item.title}
        </div>
        <div className="truncate text-xs text-ink-secondary">
          {item.mediaType === "tv_show" && totalEps > 0
            ? `${watchedEps}/${totalEps} eps`
            : `${item.year} · ${item.runtimeMinutes}m`}
        </div>
      </div>
    </Link>
  );
}

export function DemoHomePage() {
  const { notifyReadOnly } = useDemoToast();
  const [heatMode, setHeatMode] = useState<"chart" | "table">("chart");
  const heatmapDays = useMemo(() => generateDemoHeatmap(), []);
  const weeks = useMemo(() => {
    const out: Array<typeof heatmapDays> = [];
    for (let w = 0; w < 52; w++) out.push(heatmapDays.slice(w * 7, w * 7 + 7));
    return out;
  }, [heatmapDays]);

  const inProgress = DEMO_MEDIA.filter((m) => m.status === "in_progress");
  const watchlist = DEMO_MEDIA.filter((m) => m.inWatchlist);

  const cellTone = (c: number) =>
    c <= 0 ? "bg-white/[0.06]" : c === 1 ? "bg-accent/35" : c <= 2 ? "bg-accent/65" : "bg-accent";

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Bentornato, Demo</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Il tuo programma attivo, watchlist e attività annuale.
          </p>
        </div>
        <button
          type="button"
          onClick={() => notifyReadOnly("Aggiungi titolo")}
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent-active px-3.5 py-2 text-xs font-semibold text-white hover:bg-accent"
        >
          <Plus className="h-4 w-4" />
          Aggiungi titolo
        </button>
      </header>

      {/* Next Up */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Next Up</h2>
        <div className="grid gap-3.5 sm:grid-cols-2">
          {DEMO_UPCOMING.map((u) => (
            <div
              key={u.mediaId}
              className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.09] bg-surface p-4"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-accent/20 px-2 py-0.5 text-[11px] font-semibold text-accent-hover">
                    {u.episodeCode}
                  </span>
                  <span className="text-xs text-ink-muted">{u.dateLabel}</span>
                </div>
                <Link
                  to={`/demo/media/${u.mediaId}`}
                  className="mt-1 block truncate text-sm font-semibold text-ink hover:text-accent-hover"
                >
                  {u.title}
                </Link>
                <div className="truncate text-xs text-ink-secondary">{u.episodeName}</div>
              </div>
              <button
                type="button"
                onClick={() => notifyReadOnly(`Segna ${u.episodeCode} visto`)}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-accent-active px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent"
              >
                <Check className="h-3.5 w-3.5" />
                Visto
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Continue Watching */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Continue Watching</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {inProgress.map((item) => (
            <PosterCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* From Your Watchlist */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold">From Your Watchlist</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {watchlist.map((item) => (
            <PosterCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Your Activity — 52-week Heatmap */}
      <section className="rounded-2xl border border-white/[0.09] bg-surface p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold">La tua attività</h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-accent/20 px-2 py-0.5 text-xs font-semibold text-accent-hover">
              <Flame className="h-3 w-3" /> 14d
            </span>
          </div>
          <div className="inline-flex rounded-lg border border-white/[0.1] bg-canvas-subtle p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setHeatMode("chart")}
              className={
                heatMode === "chart"
                  ? "rounded-md bg-accent-active px-2.5 py-1 font-medium text-white"
                  : "rounded-md px-2.5 py-1 text-ink-secondary"
              }
            >
              Grafico
            </button>
            <button
              type="button"
              onClick={() => setHeatMode("table")}
              className={
                heatMode === "table"
                  ? "rounded-md bg-accent-active px-2.5 py-1 font-medium text-white"
                  : "rounded-md px-2.5 py-1 text-ink-secondary"
              }
            >
              Tabella
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["Completati", "42"],
            ["Ore registrate", "218h"],
            ["Giorni attivi", "146 / 364"],
            ["Serie più lunga", "31d"],
          ].map(([label, val]) => (
            <div key={label} className="rounded-xl border border-white/[0.07] bg-canvas-subtle p-3">
              <div className="text-[11px] text-ink-secondary">{label}</div>
              <div className="mt-0.5 text-lg font-semibold tabular-nums">{val}</div>
            </div>
          ))}
        </div>

        {heatMode === "chart" ? (
          <div className="overflow-x-auto pb-1">
            <div className="inline-grid grid-flow-col gap-1">
              {weeks.map((week, idx) => (
                <div key={week[0]?.dateKey ?? idx} className="grid grid-rows-7 gap-1">
                  {week.map((day) => (
                    <div
                      key={day.dateKey}
                      title={`${day.dateKey}: ${day.count}`}
                      className={`h-2.5 w-2.5 rounded-[2px] ${cellTone(day.count)}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/[0.08] text-ink-muted">
                  <th className="py-1.5">Data</th>
                  <th className="py-1.5 text-right">Visioni</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {heatmapDays
                  .filter((d) => d.count > 0)
                  .slice(-8)
                  .reverse()
                  .map((row) => (
                    <tr key={row.dateKey}>
                      <td className="py-1.5 tabular-nums">{row.dateKey}</td>
                      <td className="py-1.5 text-right font-medium tabular-nums">{row.count}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Trending */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Trending</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {DEMO_MEDIA.map((item, idx) => (
            <PosterCard key={item.id} item={item} rank={idx + 1} />
          ))}
        </div>
      </section>
    </div>
  );
}

export function DemoLibraryPage() {
  const [view, setView] = useState<"grid" | "list" | "table">("grid");
  const [typeFilter, setTypeFilter] = useState<"all" | "movie" | "tv_show">("all");
  const [q, setQ] = useState("");

  const items = DEMO_MEDIA.filter((item) => {
    if (typeFilter !== "all" && item.mediaType !== typeFilter) return false;
    if (q.trim() && !item.title.toLowerCase().includes(q.trim().toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <h1 className="text-2xl font-semibold">Library</h1>
          <p className="text-sm text-ink-secondary">{items.length} titoli nell&apos;archivio demo</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filtra titoli…"
            className="rounded-lg border border-white/[0.1] bg-surface px-3 py-1.5 text-xs text-ink outline-none focus:border-accent"
          />
          <div className="inline-flex rounded-lg border border-white/[0.1] bg-canvas-subtle p-0.5 text-xs">
            {(
              [
                ["all", "Tutti"],
                ["movie", "Film"],
                ["tv_show", "Serie TV"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setTypeFilter(k)}
                className={
                  typeFilter === k
                    ? "rounded-md bg-accent-active px-2.5 py-1 font-medium text-white"
                    : "rounded-md px-2.5 py-1 text-ink-secondary"
                }
              >
                {label}
              </button>
            ))}
          </div>
          <div className="inline-flex rounded-lg border border-white/[0.1] bg-canvas-subtle p-0.5">
            {(
              [
                ["grid", LayoutGrid],
                ["list", List],
                ["table", Table2],
              ] as const
            ).map(([mode, Icon]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setView(mode)}
                className={
                  view === mode
                    ? "rounded-md bg-accent-active p-1.5 text-white"
                    : "rounded-md p-1.5 text-ink-secondary"
                }
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </div>
      </header>

      {view === "grid" && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {items.map((item) => (
            <PosterCard key={item.id} item={item} />
          ))}
        </div>
      )}

      {view === "list" && (
        <div className="space-y-2.5">
          {items.map((item) => (
            <Link
              key={item.id}
              to={`/demo/media/${item.id}`}
              className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-surface p-3.5 hover:border-white/[0.16]"
            >
              <div>
                <div className="text-sm font-semibold text-ink">{item.title}</div>
                <div className="text-xs text-ink-secondary">
                  {item.year} · {item.genres.join(", ")}
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded bg-white/[0.08] px-2 py-0.5 text-ink-secondary">
                  {item.status.replace("_", " ")}
                </span>
                {item.rating && <span className="font-semibold text-amber-400">★ {item.rating}</span>}
              </div>
            </Link>
          ))}
        </div>
      )}

      {view === "table" && (
        <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-surface">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] bg-canvas-subtle text-ink-muted">
                <th className="px-4 py-3">Titolo</th>
                <th className="px-4 py-3">Tipo</th>
                <th className="px-4 py-3">Anno</th>
                <th className="px-4 py-3">Stato</th>
                <th className="px-4 py-3">Voto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3 font-medium">
                    <Link to={`/demo/media/${item.id}`} className="hover:text-accent-hover">
                      {item.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-ink-secondary">
                    {item.mediaType === "tv_show" ? "Serie TV" : "Film"}
                  </td>
                  <td className="px-4 py-3 text-ink-secondary">{item.year}</td>
                  <td className="px-4 py-3 text-ink-secondary">{item.status.replace("_", " ")}</td>
                  <td className="px-4 py-3 font-semibold text-amber-400">
                    {item.rating ? `★ ${item.rating}/10` : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function DemoDetailPage() {
  const { mediaId } = useParams<{ mediaId: string }>();
  const { notifyReadOnly } = useDemoToast();
  const [tab, setTab] = useState<"overview" | "activity">("overview");
  const [selectedSeason, setSelectedSeason] = useState(1);

  const item = DEMO_MEDIA.find((m) => m.id === mediaId) ?? DEMO_MEDIA[0];
  const season = item.seasons?.find((s) => s.seasonNumber === selectedSeason) ?? item.seasons?.[0];
  const nextEp = season?.episodes.find((e) => !e.watched);

  return (
    <div className="space-y-6">
      <Link
        to="/demo/library"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Torna alla libreria
      </Link>

      {/* Hero */}
      <div className="flex flex-col gap-6 rounded-2xl border border-white/[0.09] bg-surface p-6 sm:flex-row">
        <div
          className={`aspect-[2/3] w-40 shrink-0 rounded-xl border border-white/[0.1] bg-gradient-to-br ${item.posterGradient} p-4 flex flex-col justify-end`}
        >
          <div className="text-base font-bold text-white">{item.title}</div>
          <div className="text-xs text-white/60">{item.year}</div>
        </div>

        <div className="flex-1 space-y-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
              <span className="inline-flex items-center gap-1">
                {item.mediaType === "tv_show" ? <Tv className="h-3.5 w-3.5" /> : <Film className="h-3.5 w-3.5" />}
                {item.mediaType === "tv_show" ? "Serie TV" : "Film"}
              </span>
              <span>· {item.year}</span>
              <span>· {item.runtimeMinutes}m</span>
              <span>· TMDB ★ {item.tmdbRating}</span>
            </div>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{item.title}</h1>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {item.genres.map((g) => (
                <span
                  key={g}
                  className="rounded-full border border-white/[0.1] bg-canvas-subtle px-2.5 py-0.5 text-xs text-ink-secondary"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-ink-secondary">{item.overview}</p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {item.mediaType === "tv_show" && nextEp ? (
              <div className="inline-flex items-stretch">
                <button
                  type="button"
                  onClick={() =>
                    notifyReadOnly(
                      `Segna S${String(nextEp.seasonNumber).padStart(2, "0")}E${String(nextEp.episodeNumber).padStart(2, "0")} visto`,
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-l-lg bg-accent-active px-4 py-2 text-xs font-semibold text-white hover:bg-accent"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Watch S{String(nextEp.seasonNumber).padStart(2, "0")}E
                  {String(nextEp.episodeNumber).padStart(2, "0")}
                </button>
                <button
                  type="button"
                  onClick={() => notifyReadOnly("Log activity con data")}
                  className="rounded-r-lg border-l border-white/20 bg-accent-active px-2.5 py-2 text-white hover:bg-accent"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => notifyReadOnly("Registra visione")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-active px-4 py-2 text-xs font-semibold text-white hover:bg-accent"
              >
                <Repeat className="h-3.5 w-3.5" />
                Registra visione
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Overview / Activity Tabs */}
      <div className="flex items-center gap-1.5 border-b border-white/[0.08] pb-2">
        {(
          [
            ["overview", "Panoramica"],
            ["activity", `Attività (${item.watchHistory.length})`],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={
              tab === k
                ? "rounded-lg bg-accent-active px-3.5 py-1.5 text-xs font-semibold text-white"
                : "rounded-lg px-3.5 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
            }
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "activity" ? (
        <div className="rounded-2xl border border-white/[0.08] bg-surface p-5 space-y-3">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <Clock className="h-4 w-4 text-accent" />
            Cronologia visioni
          </h2>
          {item.watchHistory.length === 0 ? (
            <p className="text-xs text-ink-muted">Nessuna visione registrata.</p>
          ) : (
            <ul className="space-y-2">
              {item.watchHistory.map((w) => (
                <li
                  key={w.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-canvas-subtle px-3.5 py-2.5 text-xs"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium tabular-nums">
                      {new Date(w.watchedAt).toLocaleDateString()}
                    </span>
                    {w.episodeCode && (
                      <span className="rounded bg-accent/20 px-1.5 py-0.5 font-semibold text-accent-hover">
                        {w.episodeCode}
                      </span>
                    )}
                    {w.episodeName && <span className="text-ink-secondary">{w.episodeName}</span>}
                    {w.isRewatch && (
                      <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-amber-400">
                        Rewatch
                      </span>
                    )}
                  </div>
                  {w.notes && <span className="text-ink-muted">{w.notes}</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        item.seasons &&
        season && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {item.seasons.map((s) => (
                <button
                  key={s.seasonNumber}
                  type="button"
                  onClick={() => setSelectedSeason(s.seasonNumber)}
                  className={
                    s.seasonNumber === season.seasonNumber
                      ? "rounded-lg bg-accent-active px-3 py-1.5 text-xs font-semibold text-white"
                      : "rounded-lg border border-white/[0.1] bg-surface px-3 py-1.5 text-xs text-ink-secondary"
                  }
                >
                  {s.name} ({s.episodes.filter((e) => e.watched).length}/{s.episodes.length})
                </button>
              ))}
            </div>

            {nextEp && (
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-accent/40 bg-accent/10 p-4">
                <div>
                  <span className="rounded bg-accent/25 px-2 py-0.5 text-[11px] font-semibold text-accent-hover">
                    NEXT UP · S{String(nextEp.seasonNumber).padStart(2, "0")}E
                    {String(nextEp.episodeNumber).padStart(2, "0")}
                  </span>
                  <div className="mt-1 text-sm font-semibold">{nextEp.name}</div>
                  <p className="mt-0.5 text-xs text-ink-secondary">{nextEp.overview}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => notifyReadOnly("Scegli data visione episodio")}
                    className="rounded-lg border border-white/[0.15] bg-surface p-2 text-ink hover:bg-surface-hover"
                    title="Scegli data"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => notifyReadOnly("Segna episodio visto")}
                    className="inline-flex items-center gap-1 rounded-lg bg-accent-active px-3 py-2 text-xs font-semibold text-white hover:bg-accent"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Visto
                  </button>
                </div>
              </div>
            )}

            <ol className="space-y-2">
              {season.episodes.map((ep) => (
                <li
                  key={ep.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-surface p-3.5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={
                          ep.watched
                            ? "rounded bg-emerald-500/20 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-400"
                            : "rounded bg-white/[0.08] px-1.5 py-0.5 text-[11px] text-ink-secondary"
                        }
                      >
                        E{ep.episodeNumber}
                      </span>
                      <span className="text-sm font-semibold">{ep.name}</span>
                      <span className="text-xs text-ink-muted">{ep.runtimeMinutes}m</span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-ink-secondary">{ep.overview}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => notifyReadOnly(`Scegli data per E${ep.episodeNumber}`)}
                      className="rounded-lg p-2 text-ink-secondary hover:bg-surface-hover hover:text-ink"
                      title="Scegli data"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        notifyReadOnly(ep.watched ? "Log rewatch" : `Segna E${ep.episodeNumber} visto`)
                      }
                      className={
                        ep.watched
                          ? "rounded-lg border border-white/[0.12] bg-canvas-subtle px-3 py-1.5 text-xs text-ink-secondary hover:text-ink"
                          : "rounded-lg bg-accent-active px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent"
                      }
                    >
                      {ep.watched ? "Rewatch" : "Visto"}
                    </button>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )
      )}
    </div>
  );
}

export function DemoCollectionsPage() {
  return (
    <div className="space-y-6">
      <header className="border-b border-white/[0.08] pb-4">
        <h1 className="text-2xl font-semibold">Collections</h1>
        <p className="text-sm text-ink-secondary">Liste personali e collaborative.</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {DEMO_COLLECTIONS.map((col) => (
          <div
            key={col.id}
            className="rounded-2xl border border-white/[0.09] bg-surface p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold">
                <FolderHeart className="h-4 w-4 text-accent" />
                {col.name}
              </div>
              <span className="rounded bg-white/[0.08] px-2 py-0.5 text-[11px] text-ink-secondary">
                {col.visibility}
              </span>
            </div>
            <p className="text-xs text-ink-secondary">{col.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {col.itemIds.map((id) => {
                const m = DEMO_MEDIA.find((x) => x.id === id);
                return m ? (
                  <Link
                    key={id}
                    to={`/demo/media/${m.id}`}
                    className="rounded-lg border border-white/[0.09] bg-canvas-subtle px-2.5 py-1 text-xs hover:border-accent/50"
                  >
                    {m.title}
                  </Link>
                ) : null;
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DemoCalendarPage() {
  return (
    <div className="space-y-6">
      <header className="border-b border-white/[0.08] pb-4">
        <h1 className="text-2xl font-semibold">Calendar</h1>
        <p className="text-sm text-ink-secondary">Prossime uscite ed episodi in programma.</p>
      </header>
      <div className="space-y-3">
        {DEMO_UPCOMING.map((u) => (
          <Link
            key={u.mediaId}
            to={`/demo/media/${u.mediaId}`}
            className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-surface p-4 hover:border-white/[0.16]"
          >
            <div>
              <div className="text-sm font-semibold">
                {u.title} · <span className="text-accent-hover">{u.episodeCode}</span>
              </div>
              <div className="text-xs text-ink-secondary">{u.episodeName}</div>
            </div>
            <span className="rounded-lg bg-canvas-subtle px-2.5 py-1 text-xs text-ink-secondary">
              {u.dateLabel}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function DemoStatisticsPage() {
  return (
    <div className="space-y-6">
      <header className="border-b border-white/[0.08] pb-4">
        <h1 className="text-2xl font-semibold">Statistics</h1>
        <p className="text-sm text-ink-secondary">Riepilogo visioni e tempo trascorso.</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          ["Film visti", "28"],
          ["Episodi visti", "314"],
          ["Ore totali", "218h"],
          ["Voto medio", "8.7 / 10"],
        ].map(([label, val]) => (
          <div key={label} className="rounded-2xl border border-white/[0.08] bg-surface p-5">
            <div className="text-xs text-ink-secondary">{label}</div>
            <div className="mt-1 text-2xl font-bold tabular-nums">{val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
