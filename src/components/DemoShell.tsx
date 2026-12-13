import {
  ArrowLeft,
  BarChart3,
  Calendar,
  Eye,
  FolderHeart,
  Home,
  Library,
  Search,
  X,
} from "lucide-react";
import { type ReactNode, createContext, useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { DEMO_MEDIA } from "../data/demoData.ts";

interface DemoContextValue {
  notifyReadOnly: (actionLabel?: string) => void;
}

const DemoContext = createContext<DemoContextValue>({
  notifyReadOnly: () => {},
});

export function useDemoToast() {
  return useContext(DemoContext);
}

const NAV_ITEMS = [
  { to: "/demo", label: "Home", icon: Home, exact: true },
  { to: "/demo/library", label: "Library", icon: Library, exact: false },
  { to: "/demo/collections", label: "Collections", icon: FolderHeart, exact: false },
  { to: "/demo/calendar", label: "Calendar", icon: Calendar, exact: false },
  { to: "/demo/statistics", label: "Statistics", icon: BarChart3, exact: false },
];

export function DemoShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [toast, setToast] = useState<string | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");

  const notifyReadOnly = (actionLabel?: string) => {
    setToast(
      actionLabel
        ? `${actionLabel}: modalità Demo in sola lettura. Installa Oryven self-hosted per salvare i tuoi dati.`
        : "Modalità Demo in sola lettura. Installa Oryven self-hosted per salvare i tuoi dati.",
    );
  };

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((p) => !p);
      }
      if (e.key === "Escape") setCmdOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const cmdMatches = cmdQuery.trim()
    ? DEMO_MEDIA.filter((m) => m.title.toLowerCase().includes(cmdQuery.trim().toLowerCase()))
    : DEMO_MEDIA.slice(0, 5);

  return (
    <DemoContext.Provider value={{ notifyReadOnly }}>
      <div className="min-h-dvh bg-canvas text-ink">
        {/* Read-Only Banner */}
        <div className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-2 border-b border-accent/25 bg-accent/10 px-4 py-2 text-xs backdrop-blur-md">
          <div className="flex items-center gap-2 text-ink">
            <Eye className="h-3.5 w-3.5 text-accent-hover" />
            <span className="font-medium">Oryven Live Demo (Read-Only)</span>
            <span className="hidden text-ink-secondary sm:inline">
              · Dati di esempio · Nessun backend richiesto
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1 font-medium text-accent-hover hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Vetrina
            </Link>
            <a
              href="https://github.com/imLolloTv/oryven"
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-accent-active px-2.5 py-1 font-semibold text-white hover:bg-accent"
            >
              Self-Host
            </a>
          </div>
        </div>

        <div className="flex">
          {/* Desktop Sidebar */}
          <aside className="sticky top-9 hidden h-[calc(100dvh-2.25rem)] w-56 shrink-0 flex-col border-r border-white/[0.08] bg-canvas-subtle p-3 lg:flex">
            <Link to="/demo" className="flex items-center gap-2.5 px-2 py-2">
              <img src="/favicon.svg" alt="Oryven" className="h-7 w-7" />
              <span className="text-sm font-semibold tracking-tight">Oryven</span>
            </Link>

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="mt-2 flex w-full items-center justify-between rounded-lg border border-white/[0.09] bg-canvas px-3 py-2 text-xs text-ink-muted hover:border-white/[0.16] hover:text-ink"
            >
              <span className="flex items-center gap-2">
                <Search className="h-3.5 w-3.5" />
                Cerca…
              </span>
              <kbd className="rounded border border-white/[0.1] bg-surface px-1.5 py-0.5 text-[10px]">
                ⌘K
              </kbd>
            </button>

            <nav className="mt-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = item.exact
                  ? location.pathname === item.to
                  : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={
                      active
                        ? "flex items-center gap-2.5 rounded-lg bg-white/[0.08] px-3 py-2 text-sm font-medium text-ink"
                        : "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink-secondary hover:bg-white/[0.04] hover:text-ink"
                    }
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto rounded-xl border border-white/[0.08] bg-surface p-3 text-xs">
              <div className="font-medium text-ink">Demo User</div>
              <div className="text-ink-muted">@demo · Read-only</div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="min-w-0 flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-10">
            <div className="mx-auto max-w-6xl">{children}</div>
          </main>
        </div>

        {/* Mobile Bottom Nav */}
        <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-white/[0.08] bg-canvas-subtle/95 py-2 backdrop-blur-md lg:hidden">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={
                  active
                    ? "flex flex-col items-center gap-0.5 text-[11px] font-medium text-accent-hover"
                    : "flex flex-col items-center gap-0.5 text-[11px] text-ink-muted"
                }
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Command Palette (Ctrl+K) */}
        {cmdOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 p-4 pt-20 backdrop-blur-xs">
            <div className="w-full max-w-lg rounded-2xl border border-white/[0.12] bg-surface p-4 shadow-2xl">
              <div className="flex items-center gap-2 border-b border-white/[0.08] pb-3">
                <Search className="h-4 w-4 text-ink-muted" />
                <input
                  autoFocus
                  value={cmdQuery}
                  onChange={(e) => setCmdQuery(e.target.value)}
                  placeholder="Cerca nel catalogo demo o vai a una sezione…"
                  className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted"
                />
                <button
                  type="button"
                  onClick={() => setCmdOpen(false)}
                  className="rounded p-1 text-ink-muted hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 space-y-1">
                {cmdMatches.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setCmdOpen(false);
                      setCmdQuery("");
                      navigate(`/demo/media/${item.id}`);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-surface-hover"
                  >
                    <span className="font-medium text-ink">{item.title}</span>
                    <span className="text-xs text-ink-muted">
                      {item.mediaType === "tv_show" ? "Serie TV" : "Film"} · {item.year}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Read-Only Toast */}
        {toast && (
          <div
            role="status"
            className="fixed right-4 bottom-20 z-50 max-w-sm rounded-xl border border-accent/35 bg-surface-elevated px-4 py-3 text-xs text-ink shadow-xl lg:bottom-6"
          >
            {toast}
          </div>
        )}
      </div>
    </DemoContext.Provider>
  );
}
