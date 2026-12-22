import {
  ArrowLeft,
  BarChart3,
  Calendar,
  ChevronRight,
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

const MORE_ARCHIVE_ITEMS: readonly NavItem[] = [
  { to: "/demo/collections", label: "Collezioni", icon: FolderHeart },
  { to: "/demo/history", label: "Cronologia", icon: Clock },
  { to: "/demo/community", label: "Community", icon: Users },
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
  const [mobileHeaderCompact, setMobileHeaderCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setMobileHeaderCompact(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
                <img src="/favicon.svg" alt="" width={20} height={20} className="h-5 w-5" />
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
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/18 text-xs font-semibold text-accent-hover ring-1 ring-accent/35">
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

        {/* Mobile & PWA Scroll-Triggered Floating Context Pill (matches Oryven AppShell) */}
        <div
          className="pointer-events-none fixed inset-x-0 top-0 z-30 flex justify-center px-4 lg:hidden"
          style={{ paddingTop: "max(0.65rem, env(safe-area-inset-top, 0.65rem))" }}
        >
          {mobileHeaderCompact && (
            <button
              type="button"
              aria-label="Torna in cima"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="oryven-dock animate-page-enter pointer-events-auto inline-flex h-9 max-w-[min(82vw,300px)] cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 text-xs font-semibold tracking-tight text-ink transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <img src="/favicon.svg" alt="" width={18} height={18} className="h-[18px] w-[18px] shrink-0" />
              <span className="truncate">
                {(() => {
                  if (location.pathname === "/demo") return "Oryven";
                  const allItems = [...EXPLORE_NAV, ...ACCOUNT_NAV];
                  const matched = allItems.find((item) => isNavActive(location.pathname, item));
                  return matched ? matched.label : "Oryven";
                })()}
              </span>
            </button>
          )}
        </div>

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

        {/* Mobile & PWA Modern Floating Split Dock (3 core tabs + detached menu orb) */}
        <nav
          aria-label="Primary mobile navigation"
          className="bottom-dock-offset pointer-events-none fixed inset-x-0 z-40 flex items-center justify-center gap-2.5 px-4 lg:hidden"
        >
          <div className="oryven-dock pointer-events-auto grid max-w-[310px] flex-1 grid-cols-3 items-center gap-1 rounded-full p-1.5">
            <Link
              to="/demo"
              aria-current={isHomeActive ? "page" : undefined}
              className={`relative flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-colors duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isHomeActive
                  ? "bg-accent text-accent-ink shadow-[0_2px_12px_rgba(229,160,13,0.34)]"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <Home className="h-[17px] w-[17px] shrink-0" />
              <span className="truncate">Home</span>
            </Link>
            <Link
              to="/demo/discover"
              aria-current={isDiscoverActive ? "page" : undefined}
              className={`relative flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-colors duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isDiscoverActive
                  ? "bg-accent text-accent-ink shadow-[0_2px_12px_rgba(229,160,13,0.34)]"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <Compass className="h-[17px] w-[17px] shrink-0" />
              <span className="truncate">Esplora</span>
            </Link>
            <Link
              to="/demo/library"
              aria-current={isLibraryActive ? "page" : undefined}
              className={`relative flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-colors duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isLibraryActive
                  ? "bg-accent text-accent-ink shadow-[0_2px_12px_rgba(229,160,13,0.34)]"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <Library className="h-[17px] w-[17px] shrink-0" />
              <span className="truncate">Libreria</span>
            </Link>
          </div>

          <button
            type="button"
            aria-label="Altre sezioni"
            aria-expanded={moreSheetOpen}
            aria-haspopup="dialog"
            onClick={() => setMoreSheetOpen((p) => !p)}
            className={`oryven-dock pointer-events-auto relative flex h-[56px] w-[56px] shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,border-color,color,transform] duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              moreSheetOpen || isMoreRouteActive
                ? "border-accent/50 text-accent"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            {moreSheetOpen ? <X className="h-5 w-5" /> : <LayoutGrid className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Bottom Sheet — Asymmetric Command & Bento Sheet (matches Oryven AppShell) */}
        {moreSheetOpen && (
          <dialog
            open
            aria-modal="true"
            aria-label="Altre sezioni"
            className="fixed inset-0 z-50 m-0 flex h-full w-full max-w-none items-end justify-center border-0 bg-transparent p-0 text-inherit lg:hidden"
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label="Chiudi menu"
              onClick={() => setMoreSheetOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-[3px]"
            />
            <div className="oryven-glass-panel animate-sheet-up relative z-10 max-h-[86dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-[28px] border-b-0 px-4 pt-3 pb-7">
              <div className="mx-auto mb-3.5 h-1 w-9 rounded-full bg-ink/[0.18]" aria-hidden="true" />

              {/* Top Bar: Demo Profile Pill + Quick Search */}
              <div className="mb-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMoreSheetOpen(false);
                    notifyReadOnly("Profilo");
                  }}
                  className="group flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-full border border-ink/[0.08] bg-surface/80 py-1.5 pr-3 pl-1.5 text-left transition-colors hover:border-ink/[0.18]"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/18 text-xs font-semibold text-accent-hover ring-1 ring-accent/35">
                    DU
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold text-ink">Demo User</div>
                    <div className="truncate text-[10px] text-ink-muted">@demo · Read-only</div>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  aria-label="Cerca"
                  onClick={() => {
                    setMoreSheetOpen(false);
                    setCmdOpen(true);
                  }}
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ink/[0.09] bg-surface text-ink-secondary transition-colors hover:border-ink/[0.2] hover:text-ink"
                >
                  <Search className="h-4 w-4" />
                </button>
              </div>

              {/* Asymmetric Bento Grid: 2 Featured Tiles + 3 Balanced Archive Tiles */}
              <div className="space-y-2">
                <div className="grid grid-cols-12 gap-2">
                  <Link
                    to="/demo/statistics"
                    onClick={() => setMoreSheetOpen(false)}
                    aria-current={location.pathname.startsWith("/demo/statistics") ? "page" : undefined}
                    className={`col-span-7 flex min-h-[92px] flex-col justify-between rounded-2xl border p-3.5 transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] ${
                      location.pathname.startsWith("/demo/statistics")
                        ? "border-accent/45 bg-accent/14 text-ink"
                        : "border-ink/[0.09] bg-surface-elevated/90 text-ink hover:border-ink/[0.18]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-accent/15 text-accent">
                        <BarChart3 className="h-4 w-4" />
                      </span>
                      <ChevronRight className="h-4 w-4 text-ink-muted" />
                    </div>
                    <div className="mt-2.5">
                      <div className="text-sm font-semibold text-ink">Statistiche</div>
                      <div className="mt-0.5 text-[11px] text-ink-secondary">
                        Ore, streak e obiettivi
                      </div>
                    </div>
                  </Link>

                  <Link
                    to="/demo/calendar"
                    onClick={() => setMoreSheetOpen(false)}
                    aria-current={location.pathname.startsWith("/demo/calendar") ? "page" : undefined}
                    className={`col-span-5 flex min-h-[92px] flex-col justify-between rounded-2xl border p-3.5 transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] ${
                      location.pathname.startsWith("/demo/calendar")
                        ? "border-accent/45 bg-accent/14 text-ink"
                        : "border-ink/[0.09] bg-surface text-ink hover:border-ink/[0.18]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-ink/[0.07] text-ink-subtle">
                        <Calendar className="h-4 w-4" />
                      </span>
                      <ChevronRight className="h-4 w-4 text-ink-muted" />
                    </div>
                    <div className="mt-2.5">
                      <div className="text-sm font-semibold text-ink">Calendario</div>
                      <div className="mt-0.5 text-[11px] text-ink-secondary">Prossime uscite</div>
                    </div>
                  </Link>
                </div>

                {/* Balanced 3-Column Archive Row */}
                <div className="grid grid-cols-3 gap-2">
                  {MORE_ARCHIVE_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = isNavActive(location.pathname, item);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMoreSheetOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-[70px] min-w-0 flex-col justify-between rounded-2xl border p-2.5 transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] min-[380px]:p-3 ${
                          active
                            ? "border-accent/45 bg-accent/14 text-accent-hover"
                            : "border-ink/[0.08] bg-surface text-ink-subtle hover:border-ink/[0.16] hover:bg-surface-hover"
                        }`}
                      >
                        <Icon
                          className={`h-[18px] w-[18px] shrink-0 ${
                            active ? "text-accent" : "text-ink-secondary"
                          }`}
                        />
                        <span className="mt-2 truncate text-[11px] font-semibold text-ink min-[380px]:text-xs">
                          {item.label}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Segmented Utility Dock */}
              <div className="mt-4 flex items-stretch gap-1 rounded-2xl border border-ink/[0.08] bg-canvas-subtle/90 p-1.5">
                <Link
                  to="/demo/plugins"
                  onClick={() => setMoreSheetOpen(false)}
                  aria-current={location.pathname.startsWith("/demo/plugins") ? "page" : undefined}
                  className={`flex min-h-[48px] min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[11px] font-medium transition-colors sm:min-h-10 sm:flex-row sm:gap-1.5 sm:px-2.5 sm:text-xs ${
                    location.pathname.startsWith("/demo/plugins")
                      ? "bg-accent/15 text-accent-hover"
                      : "text-ink-secondary hover:bg-surface hover:text-ink"
                  }`}
                >
                  <Puzzle className="h-4 w-4 shrink-0 sm:h-3.5 sm:w-3.5" />
                  <span className="max-w-full truncate">Plugin</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMoreSheetOpen(false);
                    notifyReadOnly("Impostazioni");
                  }}
                  className="flex min-h-[48px] min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[11px] font-medium text-ink-secondary transition-colors hover:bg-surface hover:text-ink sm:min-h-10 sm:flex-row sm:gap-1.5 sm:px-2.5 sm:text-xs"
                >
                  <Settings className="h-4 w-4 shrink-0 sm:h-3.5 sm:w-3.5" />
                  <span className="max-w-full truncate">Impostazioni</span>
                </button>
                <Link
                  to="/"
                  onClick={() => setMoreSheetOpen(false)}
                  className="flex min-h-[48px] min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[11px] font-medium text-accent-hover transition-colors hover:bg-accent/10 sm:min-h-10 sm:flex-row sm:gap-1.5 sm:px-2.5 sm:text-xs"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0 sm:h-3.5 sm:w-3.5" />
                  <span className="max-w-full truncate">Vetrina</span>
                </Link>
              </div>
            </div>
          </dialog>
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
