import {
  ArrowLeft,
  BarChart3,
  Calendar,
  ChevronUp,
  Clock,
  Compass,
  Eye,
  FolderHeart,
  Github,
  Home,
  LayoutGrid,
  Library,
  PanelLeftClose,
  PanelLeftOpen,
  Puzzle,
  Search,
  Settings,
  User,
  Users,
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

interface NavItem {
  to: string;
  label: string;
  icon: typeof Home;
  exact?: boolean;
}

const EXPLORE_NAV: readonly NavItem[] = [
  { to: "/demo", label: "Home", icon: Home, exact: true },
  { to: "/demo/discover", label: "Esplora", icon: Compass },
  { to: "/demo/library", label: "Libreria", icon: Library },
  { to: "/demo/collections", label: "Collezioni", icon: FolderHeart },
  { to: "/demo/history", label: "Cronologia", icon: Clock },
  { to: "/demo/calendar", label: "Calendario", icon: Calendar },
  { to: "/demo/statistics", label: "Statistiche", icon: BarChart3 },
  { to: "/demo/community", label: "Community", icon: Users },
];

const ACCOUNT_NAV: readonly NavItem[] = [
  { to: "/demo/plugins", label: "Plugin", icon: Puzzle },
];

const MORE_ITEMS: readonly NavItem[] = [
  { to: "/demo/collections", label: "Collezioni", icon: FolderHeart },
  { to: "/demo/history", label: "Cronologia", icon: Clock },
  { to: "/demo/calendar", label: "Calendario", icon: Calendar },
  { to: "/demo/statistics", label: "Statistiche", icon: BarChart3 },
  { to: "/demo/community", label: "Community", icon: Users },
  { to: "/demo/plugins", label: "Plugin", icon: Puzzle },
];

function isNavActive(pathname: string, item: NavItem): boolean {
  if (item.exact) return pathname === item.to;
  return pathname.startsWith(item.to);
}

export function DemoShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [toast, setToast] = useState<string | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);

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
    setMoreSheetOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((p) => !p);
      }
      if (e.key === "Escape") {
        setCmdOpen(false);
        setMoreSheetOpen(false);
        setProfileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const cmdMatches = cmdQuery.trim()
    ? DEMO_MEDIA.filter((m) => m.title.toLowerCase().includes(cmdQuery.trim().toLowerCase()))
    : DEMO_MEDIA.slice(0, 6);

  const isHomeActive = location.pathname === "/demo";
  const isDiscoverActive =
    location.pathname.startsWith("/demo/discover") || location.pathname.startsWith("/demo/media");
  const isLibraryActive = location.pathname.startsWith("/demo/library");
  const isMoreRouteActive = !isHomeActive && !isDiscoverActive && !isLibraryActive;

  return (
    <DemoContext.Provider value={{ notifyReadOnly }}>
      <div className="min-h-dvh bg-canvas text-ink">
        {/* Desktop Collapsible Rail (1:1 match with real Oryven AppShell) */}
        <aside
          className={`fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-ink/[0.09] bg-canvas-subtle transition-[width] duration-200 ease-out lg:flex ${
            collapsed ? "w-[72px]" : "w-60"
          }`}
        >
          {/* Brand Header */}
          <div
            className={`flex h-16 items-center border-b border-ink/[0.08] px-3.5 ${
              collapsed ? "justify-center" : "justify-between"
            }`}
          >
            <Link
              to="/demo"
              className={`flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-ink/[0.12] bg-surface-elevated">
                <img src="/favicon.svg" alt="" className="h-5 w-5" />
              </div>
              {!collapsed && (
                <span className="text-[15px] font-semibold tracking-tight text-ink">Oryven</span>
              )}
            </Link>
            {!collapsed && (
              <button
                type="button"
                aria-label="Comprimi barra laterale"
                title="Comprimi barra laterale"
                onClick={() => setCollapsed(true)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
              >
                <PanelLeftClose className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Search / Expand Toggle */}
          {collapsed ? (
            <div className="flex flex-col items-center gap-2 pt-2.5">
              <button
                type="button"
                aria-label="Espandi barra laterale"
                title="Espandi barra laterale"
                onClick={() => setCollapsed(false)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
              >
                <PanelLeftOpen className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="px-3 pt-3">
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-ink/[0.09] bg-canvas px-3 py-2 text-xs text-ink-muted transition-colors hover:border-ink/[0.16] hover:text-ink-subtle"
              >
                <span className="flex items-center gap-2 truncate">
                  <Search className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">Cerca…</span>
                </span>
                <kbd className="rounded border border-ink/[0.1] bg-surface px-1.5 py-0.5 font-sans text-[10px] text-ink-secondary">
                  ⌘K
                </kbd>
              </button>
            </div>
          )}

          {/* Navigation Sections */}
          <nav
            aria-label="Main navigation"
            className="flex-1 space-y-5 overflow-x-hidden overflow-y-auto px-2.5 py-3"
          >
            {[
              { id: "explore", title: "Esplora", items: EXPLORE_NAV },
              { id: "account", title: "Account", items: ACCOUNT_NAV },
            ].map((section) => (
              <div key={section.id} className="space-y-1">
                {!collapsed ? (
                  <div className="px-2.5 pb-1 text-[11px] font-medium text-ink-muted">
                    {section.title}
                  </div>
                ) : (
                  <div className="mx-auto my-2 h-px w-6 bg-ink/[0.08]" aria-hidden="true" />
                )}
                <div className="space-y-0.5">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const active = isNavActive(location.pathname, item);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        title={collapsed ? item.label : undefined}
                        aria-current={active ? "page" : undefined}
                        className={`group flex min-h-9 items-center gap-3 rounded-lg text-[13.5px] font-medium transition-[background-color,color,box-shadow,transform] duration-150 ease-out active:scale-[0.98] ${
                          collapsed ? "mx-auto h-9 w-9 justify-center p-0" : "px-2.5 py-2"
                        } ${
                          active
                            ? "bg-accent/16 text-accent-hover ring-1 ring-inset ring-accent/30"
                            : "text-ink-secondary hover:bg-ink/[0.05] hover:text-ink"
                        }`}
                      >
                        <Icon
                          className={`h-[18px] w-[18px] shrink-0 transition-[transform,color] duration-150 ${
                            active
                              ? "scale-105 text-accent-hover"
                              : "text-ink-muted group-hover:text-ink-subtle"
                          }`}
                        />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Footer Profile Menu */}
          <div className="relative border-t border-ink/[0.08] p-2.5">
            {profileOpen && (
              <div className="absolute right-2.5 bottom-full left-2.5 mb-2 rounded-xl border border-ink/[0.12] bg-surface-elevated p-1.5 shadow-2xl">
                <div className="px-2.5 py-1.5">
                  <div className="truncate text-xs font-semibold text-ink">Demo User</div>
                  <div className="truncate text-[11px] text-ink-secondary">@demo · Read-only</div>
                </div>
                <div className="my-1 h-px bg-ink/[0.08]" />
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    notifyReadOnly("Profilo");
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs text-ink-secondary hover:bg-ink/[0.06] hover:text-ink"
                >
                  <User className="h-3.5 w-3.5" />
                  Profilo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    notifyReadOnly("Impostazioni");
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs text-ink-secondary hover:bg-ink/[0.06] hover:text-ink"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Impostazioni
                </button>
                <div className="my-1 h-px bg-ink/[0.08]" />
                <Link
                  to="/"
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-accent-hover hover:bg-accent/10"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Torna alla Vetrina
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setProfileOpen((p) => !p)}
              title={collapsed ? "Demo User (@demo)" : undefined}
              className={`flex cursor-pointer items-center gap-2.5 rounded-lg text-left transition-colors hover:bg-ink/[0.06] ${
                collapsed ? "mx-auto h-10 w-10 justify-center p-0" : "w-full p-2"
              }`}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-blue-700 text-xs font-semibold text-white ring-1 ring-ink/[0.14]">
                DU
              </div>
              {!collapsed && (
                <>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold text-ink">Demo User</div>
                    <div className="truncate text-[11px] text-ink-muted">@demo</div>
                  </div>
                  <ChevronUp
                    className={`h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 ${
                      profileOpen ? "rotate-180 text-ink" : ""
                    }`}
                  />
                </>
              )}
            </button>
          </div>
        </aside>

        {/* Mobile & PWA Top Header */}
        <header className="sticky top-0 z-30 border-b border-ink/[0.08] bg-canvas/90 backdrop-blur-md lg:hidden">
          <div className="flex h-14 items-center justify-between px-4">
            <Link to="/demo" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-ink/[0.12] bg-surface-elevated">
                <img src="/favicon.svg" alt="" className="h-5 w-5" />
              </div>
              <span className="text-[15px] font-semibold tracking-tight text-ink">Oryven</span>
            </Link>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Cerca"
                onClick={() => setCmdOpen(true)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-secondary hover:bg-ink/[0.07] hover:text-ink"
              >
                <Search className="h-5 w-5" />
              </button>
              <Link
                to="/"
                className="rounded-lg border border-ink/[0.12] bg-surface px-2.5 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
              >
                Vetrina
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main
          className={`min-h-dvh pb-28 transition-[padding-left] duration-200 ease-out lg:pb-10 ${
            collapsed ? "lg:pl-[72px]" : "lg:pl-60"
          }`}
        >
          {/* Compact Read-Only Demo Bar inside Main */}
          <div className="border-b border-accent/20 bg-accent/[0.08] px-4 py-2 sm:px-6 lg:px-10">
            <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-ink">
                <Eye className="h-3.5 w-3.5 text-accent-hover" />
                <span className="font-medium">Live Demo (Read-Only)</span>
                <span className="hidden text-ink-secondary sm:inline">
                  · Interfaccia reale di Oryven con dati di esempio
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
                  className="inline-flex items-center gap-1.5 rounded-md bg-accent px-2.5 py-1 font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  <Github className="h-3.5 w-3.5" />
                  Self-Host
                </a>
              </div>
            </div>
          </div>

          <div
            key={location.pathname}
            className="animate-page-enter mx-auto w-full max-w-[1360px] px-4 py-5 sm:px-6 lg:px-10 lg:py-8"
          >
            {children}
          </div>
        </main>

        {/* Mobile & PWA Floating iOS-Style Bottom Dock (Exact 4 items like real Oryven) */}
        <nav
          aria-label="Primary mobile navigation"
          className="bottom-dock-offset pointer-events-none fixed inset-x-0 z-40 flex justify-center px-4 lg:hidden"
        >
          <div className="oryven-dock pointer-events-auto grid w-full max-w-[390px] grid-cols-4 items-center gap-1 rounded-[26px] p-1.5">
            <Link
              to="/demo"
              className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[20px] px-2 py-1.5 text-[11px] font-medium transition-all active:scale-95 ${
                isHomeActive
                  ? "bg-accent/18 text-accent-hover shadow-[inset_0_0_0_1px_rgba(59,130,246,0.3)]"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <Home className="h-5 w-5" />
              <span>Home</span>
            </Link>
            <Link
              to="/demo/discover"
              className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[20px] px-2 py-1.5 text-[11px] font-medium transition-all active:scale-95 ${
                isDiscoverActive
                  ? "bg-accent/18 text-accent-hover shadow-[inset_0_0_0_1px_rgba(59,130,246,0.3)]"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <Compass className="h-5 w-5" />
              <span>Esplora</span>
            </Link>
            <Link
              to="/demo/library"
              className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[20px] px-2 py-1.5 text-[11px] font-medium transition-all active:scale-95 ${
                isLibraryActive
                  ? "bg-accent/18 text-accent-hover shadow-[inset_0_0_0_1px_rgba(59,130,246,0.3)]"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <Library className="h-5 w-5" />
              <span>Libreria</span>
            </Link>
            <button
              type="button"
              onClick={() => setMoreSheetOpen((p) => !p)}
              className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[20px] px-2 py-1.5 text-[11px] font-medium transition-all active:scale-95 ${
                moreSheetOpen || isMoreRouteActive
                  ? "bg-accent/18 text-accent-hover shadow-[inset_0_0_0_1px_rgba(59,130,246,0.3)]"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <LayoutGrid className="h-5 w-5" />
              <span>Altro</span>
            </button>
          </div>
        </nav>

        {/* Mobile More Bottom Sheet */}
        {moreSheetOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center lg:hidden">
            <button
              type="button"
              aria-label="Chiudi menu"
              onClick={() => setMoreSheetOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-[2px]"
            />
            <div className="animate-sheet-up relative z-10 w-full max-w-md rounded-t-3xl border-t border-ink/[0.12] bg-surface p-5 pb-8 shadow-2xl">
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-ink/20" />
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-ink">Altre sezioni</h2>
                <button
                  type="button"
                  onClick={() => setMoreSheetOpen(false)}
                  className="rounded-lg p-1.5 text-ink-muted hover:bg-ink/[0.06] hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {MORE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = isNavActive(location.pathname, item);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-xs font-medium ${
                        active
                          ? "border-accent/30 bg-accent/16 text-accent-hover"
                          : "border-ink/[0.08] bg-canvas-subtle text-ink-secondary hover:text-ink"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Command Palette (Ctrl+K) */}
        {cmdOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 p-4 pt-20 backdrop-blur-xs">
            <div className="w-full max-w-lg rounded-2xl border border-ink/[0.12] bg-surface p-4 shadow-2xl">
              <div className="flex items-center gap-2 border-b border-ink/[0.08] pb-3">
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
            className="fixed right-4 bottom-24 z-50 max-w-sm rounded-xl border border-accent/35 bg-surface-elevated px-4 py-3 text-xs text-ink shadow-xl lg:bottom-6"
          >
            {toast}
          </div>
        )}
      </div>
    </DemoContext.Provider>
  );
}
