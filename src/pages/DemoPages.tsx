import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Film,
  Flame,
  FolderHeart,
  Heart,
  LayoutGrid,
  Library,
  List,
  MessageSquare,
  Play,
  PlayCircle,
  Plus,
  Puzzle,
  Repeat,
  Search,
  Star,
  Table2,
  Tv,
  Users,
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
  const [imgFailed, setImgFailed] = useState(false);
  const watchedEps =
    item.seasons?.flatMap((s) => s.episodes).filter((e) => e.watched).length ?? 0;
  const totalEps = item.seasons?.flatMap((s) => s.episodes).length ?? 0;
  const progressPct = totalEps > 0 ? Math.round((watchedEps / totalEps) * 100) : 0;

  return (
    <Link
      to={`/demo/media/${item.id}`}
      className="group relative block space-y-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <div
        className={`relative aspect-[2/3] overflow-hidden rounded-xl border border-ink/[0.09] bg-gradient-to-br ${item.posterGradient} transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-ink/[0.22] group-hover:shadow-xl`}
      >
        {item.posterUrl && !imgFailed ? (
          <img
            src={item.posterUrl}
            alt={item.title}
            width={500}
            height={750}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full flex-col justify-end p-3">
            <div className="text-sm font-bold leading-tight text-white">{item.title}</div>
            <div className="mt-0.5 text-[11px] text-white/60">{item.year}</div>
          </div>
        )}

        {/* Subtle gradient scrim for legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />

        {/* Top badges */}
        <div className="absolute inset-x-2.5 top-2.5 flex items-start justify-between">
          {rank !== undefined ? (
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/75 text-[11px] font-bold text-white ring-1 ring-white/20 backdrop-blur-xs">
              {rank}
            </span>
          ) : (
            <span className="rounded-md bg-black/65 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-white/90 uppercase backdrop-blur-xs">
              {item.mediaType === "tv_show" ? "TV" : "Film"}
            </span>
          )}
          {item.rating && (
            <span className="inline-flex items-center gap-0.5 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold text-state-amber-soft backdrop-blur-xs">
              <Star className="h-2.5 w-2.5 fill-state-amber-soft" />
              {item.rating}
            </span>
          )}
        </div>

        {/* TV episode progress bar */}
        {item.mediaType === "tv_show" && totalEps > 0 && (
          <div className="absolute inset-x-2.5 bottom-2.5 space-y-1">
            <div className="flex items-center justify-between text-[10px] font-medium text-white/90 tabular-nums">
              <span>
                {watchedEps}/{totalEps} ep
              </span>
              <span>{progressPct}%</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-accent transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}
      </div>
      <div>
        <div className="truncate text-[13.5px] font-medium text-ink transition-colors group-hover:text-accent-hover">
          {item.title}
        </div>
        <div className="truncate text-xs text-ink-secondary">
          {item.mediaType === "tv_show" && totalEps > 0
            ? `${item.year} · ${watchedEps}/${totalEps} episodi`
            : `${item.year} · ${item.runtimeMinutes}m`}
        </div>
      </div>
    </Link>
  );
}

function SectionHeader({
  title,
  subtitle,
  actionTo,
  actionLabel,
}: {
  title: string;
  subtitle?: string;
  actionTo?: string;
  actionLabel?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-ink/[0.08] pb-3">
      <div>
        <h2 className="text-base font-semibold tracking-tight text-ink sm:text-lg">{title}</h2>
        {subtitle && <p className="mt-0.5 text-xs text-ink-secondary">{subtitle}</p>}
      </div>
      {actionTo && actionLabel && (
        <Link
          to={actionTo}
          className="inline-flex min-h-8 shrink-0 items-center gap-1 text-xs font-medium text-ink transition-colors hover:text-accent-hover"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

export function DemoHomePage() {
  const { notifyReadOnly } = useDemoToast();
  const [heatMode, setHeatMode] = useState<"chart" | "table">("chart");
  const [quickQuery, setQuickQuery] = useState("");
  const heatmapDays = useMemo(() => generateDemoHeatmap(), []);
  const weeks = useMemo(() => {
    const out: Array<typeof heatmapDays> = [];
    for (let w = 0; w < 52; w++) out.push(heatmapDays.slice(w * 7, w * 7 + 7));
    return out;
  }, [heatmapDays]);

  const inProgress = DEMO_MEDIA.filter((m) => m.status === "in_progress");
  const watchlist = DEMO_MEDIA.filter((m) => m.inWatchlist);
  const completedCount = DEMO_MEDIA.filter((m) => m.status === "completed").length;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Buongiorno" : hour < 18 ? "Buon pomeriggio" : "Buonasera";

  const cellTone = (c: number) =>
    c <= 0 ? "bg-ink/[0.06]" : c === 1 ? "bg-accent/35" : c <= 2 ? "bg-accent/65" : "bg-accent";

  return (
    <div className="space-y-8">
      {/* Header matching real OverviewPage */}
      <header className="flex flex-col gap-4 border-b border-ink/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {greeting}, Demo
          </h1>
          <p className="text-sm text-ink-secondary">
            Il tuo programma attivo, prossimi episodi e attività degli ultimi 12 mesi.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
            <input
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && quickQuery.trim()) {
                  notifyReadOnly(`Ricerca "${quickQuery.trim()}"`);
                }
              }}
              placeholder="Cerca film o serie…"
              className="h-9 w-48 rounded-lg border border-ink/[0.1] bg-surface pl-8 pr-3 text-xs text-ink outline-none placeholder:text-ink-muted focus:border-accent sm:w-56"
            />
          </div>
          <button
            type="button"
            onClick={() => notifyReadOnly("Aggiungi titolo")}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
          >
            <Plus className="h-4 w-4" />
            Aggiungi
          </button>
        </div>
      </header>

      {/* KPI Strip matching real OverviewPage */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "In libreria", value: String(DEMO_MEDIA.length), icon: Library, tone: "text-accent-hover" },
          { label: "In corso", value: String(inProgress.length), icon: PlayCircle, tone: "text-state-sky" },
          { label: "Completati", value: String(completedCount), icon: CheckCircle2, tone: "text-state-emerald" },
          { label: "Watchlist", value: String(watchlist.length), icon: Bookmark, tone: "text-state-amber-soft" },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-xl border border-ink/[0.08] bg-surface px-4 py-3.5 transition-colors hover:border-ink/[0.14]"
            >
              <div className="flex items-center justify-between text-xs text-ink-secondary">
                <span>{kpi.label}</span>
                <Icon className={`h-4 w-4 ${kpi.tone}`} />
              </div>
              <div className="mt-1.5 text-2xl font-semibold tracking-tight text-ink tabular-nums">
                {kpi.value}
              </div>
            </div>
          );
        })}
      </section>

      {/* Next Up */}
      <section className="space-y-3.5">
        <SectionHeader
          title="Next Up"
          subtitle="I prossimi episodi pronti da guardare nelle tue serie in corso"
          actionTo="/demo/calendar"
          actionLabel="Calendario"
        />
        <div className="grid gap-3.5 sm:grid-cols-2">
          {DEMO_UPCOMING.map((u) => {
            const media = DEMO_MEDIA.find((m) => m.id === u.mediaId);
            return (
              <div
                key={u.mediaId}
                className="flex items-center justify-between gap-4 rounded-xl border border-ink/[0.09] bg-surface p-3.5 transition-colors hover:border-ink/[0.16]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div
                    className={`h-14 w-10 shrink-0 overflow-hidden rounded-lg border border-ink/[0.1] bg-gradient-to-br ${
                      media?.posterGradient ?? "from-slate-800 to-zinc-950"
                    }`}
                  >
                    {media?.posterUrl && (
                      <img
                        src={media.posterUrl}
                        alt=""
                        width={40}
                        height={56}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-accent/18 px-2 py-0.5 text-[11px] font-semibold text-accent-hover ring-1 ring-inset ring-accent/25">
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
                </div>
                <button
                  type="button"
                  onClick={() => notifyReadOnly(`Segna ${u.episodeCode} visto`)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  <Check className="h-3.5 w-3.5" />
                  Visto
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Continue Watching */}
      <section className="space-y-3.5">
        <SectionHeader
          title="Continua a guardare"
          actionTo="/demo/library"
          actionLabel="Vedi libreria"
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {inProgress.map((item) => (
            <PosterCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* From Your Watchlist */}
      <section className="space-y-3.5">
        <SectionHeader
          title="Dalla tua Watchlist"
          actionTo="/demo/library"
          actionLabel="Tutti i titoli"
        />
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
                  ? "rounded-md bg-accent px-2.5 py-1 font-semibold text-accent-ink"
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
                  ? "rounded-md bg-accent px-2.5 py-1 font-semibold text-accent-ink"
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
                    ? "rounded-md bg-accent px-2.5 py-1 font-semibold text-accent-ink"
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
                    ? "rounded-md bg-accent p-1.5 text-accent-ink"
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
                  className="inline-flex items-center gap-1.5 rounded-l-lg bg-accent px-4 py-2 text-xs font-semibold text-accent-ink hover:bg-accent-hover"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Watch S{String(nextEp.seasonNumber).padStart(2, "0")}E
                  {String(nextEp.episodeNumber).padStart(2, "0")}
                </button>
                <button
                  type="button"
                  onClick={() => notifyReadOnly("Log activity con data")}
                  className="rounded-r-lg border-l border-accent-ink/20 bg-accent px-2.5 py-2 text-accent-ink hover:bg-accent-hover"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => notifyReadOnly("Registra visione")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-accent-ink hover:bg-accent-hover"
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
                ? "rounded-lg bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-ink"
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
                      ? "rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-ink"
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
                    className="inline-flex items-center gap-1 rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-accent-ink hover:bg-accent-hover"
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
                          : "rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-ink hover:bg-accent-hover"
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
          <div key={label} className="rounded-2xl border border-ink/[0.08] bg-surface p-5">
            <div className="text-xs text-ink-secondary">{label}</div>
            <div className="mt-1 text-2xl font-bold tabular-nums">{val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DemoDiscoverPage() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("all");
  const allGenres = Array.from(new Set(DEMO_MEDIA.flatMap((m) => m.genres)));
  const filtered = DEMO_MEDIA.filter((m) => {
    if (genre !== "all" && !m.genres.includes(genre)) return false;
    if (query.trim() && !m.title.toLowerCase().includes(query.trim().toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/[0.08] pb-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
            <Compass className="h-5 w-5 text-accent" />
            Esplora
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Scopri film, serie TV e anime popolari tramite TMDB e aggiungi alla tua libreria.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca nel catalogo…"
            className="h-9 rounded-lg border border-ink/[0.1] bg-surface px-3 text-xs text-ink outline-none focus:border-accent"
          />
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="h-9 rounded-lg border border-ink/[0.1] bg-surface px-3 text-xs text-ink outline-none focus:border-accent"
          >
            <option value="all">Tutti i generi</option>
            {allGenres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {filtered.map((item, idx) => (
          <PosterCard key={item.id} item={item} rank={idx + 1} />
        ))}
      </div>
    </div>
  );
}

export function DemoHistoryPage() {
  const allEvents = DEMO_MEDIA.flatMap((m) =>
    m.watchHistory.map((h) => ({ ...h, media: m })),
  ).sort((a, b) => new Date(b.watchedAt).getTime() - new Date(a.watchedAt).getTime());

  return (
    <div className="space-y-6">
      <header className="border-b border-ink/[0.08] pb-4">
        <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
          <Clock className="h-5 w-5 text-accent" />
          Cronologia
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Registro cronologico completo delle visioni e dei rewatch.
        </p>
      </header>

      <div className="space-y-2.5">
        {allEvents.map((ev) => (
          <Link
            key={ev.id}
            to={`/demo/media/${ev.media.id}`}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ink/[0.08] bg-surface px-4 py-3 transition-colors hover:border-ink/[0.16]"
          >
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <span>{ev.media.title}</span>
                {ev.episodeCode && (
                  <span className="rounded bg-accent/18 px-1.5 py-0.5 text-[11px] font-semibold text-accent-hover">
                    {ev.episodeCode}
                  </span>
                )}
                {ev.isRewatch && (
                  <span className="rounded bg-state-amber/15 px-1.5 py-0.5 text-[10px] font-medium text-state-amber-soft">
                    Rewatch
                  </span>
                )}
              </div>
              <div className="text-xs text-ink-secondary">
                {ev.episodeName ?? ev.notes ?? (ev.media.mediaType === "movie" ? "Film" : "Serie TV")}
              </div>
            </div>
            <span className="text-xs text-ink-muted tabular-nums">
              {new Date(ev.watchedAt).toLocaleDateString("it-IT", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function DemoCommunityPage() {
  const { notifyReadOnly } = useDemoToast();
  const posts = [
    {
      id: "c1",
      user: "Lorenzo",
      handle: "@lollo",
      mediaId: "tv-severance",
      mediaTitle: "Severance",
      rating: 9.5,
      text: "Regia ipnotica e atmosfera unica. Il finale della prima stagione è tra i migliori degli ultimi anni.",
      likes: 12,
      comments: 3,
      time: "2 ore fa",
    },
    {
      id: "c2",
      user: "Giulia",
      handle: "@giulia_m",
      mediaId: "movie-dune-2",
      mediaTitle: "Dune: Part Two",
      rating: 9.5,
      text: "Sound design e fotografia semplicemente monumentali. Rivisto in 4K HDR ed è ancora più impressionante.",
      likes: 8,
      comments: 2,
      time: "Ieri",
    },
  ];

  return (
    <div className="space-y-6">
      <header className="border-b border-ink/[0.08] pb-4">
        <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
          <Users className="h-5 w-5 text-accent" />
          Community locale
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Recensioni, liste collaborative e attività degli utenti della tua istanza self-hosted.
        </p>
      </header>

      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="rounded-2xl border border-ink/[0.08] bg-surface p-5 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-xs font-semibold text-accent-hover">
                  {post.user.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink">
                    {post.user}{" "}
                    <span className="font-normal text-ink-muted">{post.handle}</span>
                  </div>
                  <div className="text-[11px] text-ink-muted">{post.time}</div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-lg bg-state-amber/15 px-2 py-0.5 text-xs font-semibold text-state-amber-soft">
                <Star className="h-3 w-3 fill-state-amber-soft" />
                {post.rating}
              </span>
            </div>
            <Link
              to={`/demo/media/${post.mediaId}`}
              className="inline-block text-xs font-semibold text-accent-hover hover:underline"
            >
              {post.mediaTitle}
            </Link>
            <p className="text-sm leading-relaxed text-ink-subtle">{post.text}</p>
            <div className="flex items-center gap-4 pt-1 text-xs text-ink-muted">
              <button
                type="button"
                onClick={() => notifyReadOnly("Mi piace")}
                className="inline-flex cursor-pointer items-center gap-1 hover:text-ink"
              >
                <Heart className="h-3.5 w-3.5" /> {post.likes}
              </button>
              <button
                type="button"
                onClick={() => notifyReadOnly("Commenta")}
                className="inline-flex cursor-pointer items-center gap-1 hover:text-ink"
              >
                <MessageSquare className="h-3.5 w-3.5" /> {post.comments}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DemoPluginsPage() {
  const { notifyReadOnly } = useDemoToast();
  const plugins = [
    {
      id: "jellyfin-scrobbler",
      name: "Jellyfin Scrobbler (Demo)",
      version: "1.0.0",
      status: "Attivo",
      desc: "Esempio di plugin per sincronizzare automaticamente il progresso di visione dal proprio media server locale.",
    },
    {
      id: "csv-importer",
      name: "Universal Importer (Demo)",
      version: "1.0.0",
      status: "Attivo",
      desc: "Esempio di plugin per importare librerie, voti e cronologia da export CSV/JSON di piattaforme esterne.",
    },
    {
      id: "webhook-notifier",
      name: "Webhook & Discord Bridge (Demo)",
      version: "1.0.0",
      status: "Attivo",
      desc: "Esempio di estensione per inviare notifiche personalizzate su Discord, Telegram o n8n al completamento di un titolo.",
    },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/[0.08] pb-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
            <Puzzle className="h-5 w-5 text-accent" />
            Plugin &amp; Integrazioni
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Estensioni installate su questa istanza con permessi isolati e sandbox dedicati.
          </p>
        </div>
        <button
          type="button"
          onClick={() => notifyReadOnly("Installa plugin")}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-accent-ink hover:bg-accent-hover"
        >
          <Plus className="h-3.5 w-3.5" />
          Installa da GitHub / ZIP
        </button>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {plugins.map((plg) => (
          <div
            key={plg.id}
            className="flex flex-col justify-between rounded-2xl border border-ink/[0.08] bg-surface p-5 space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-ink">{plg.name}</span>
                <span className="rounded-full bg-state-emerald/15 px-2 py-0.5 text-[10px] font-semibold text-state-emerald-soft">
                  {plg.status}
                </span>
              </div>
              <div className="text-[11px] font-mono text-ink-muted">v{plg.version}</div>
              <p className="text-xs leading-relaxed text-ink-secondary">{plg.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => notifyReadOnly(`Configura ${plg.name}`)}
              className="w-full cursor-pointer rounded-lg border border-ink/[0.1] bg-canvas-subtle py-2 text-xs font-medium text-ink transition-colors hover:bg-surface-hover"
            >
              Configura
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
