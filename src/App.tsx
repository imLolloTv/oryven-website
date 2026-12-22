import { lazy, type ReactNode, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage.tsx";

const DemoShell = lazy(() =>
  import("./components/DemoShell.tsx").then((m) => ({ default: m.DemoShell })),
);
const DemoHomePage = lazy(() =>
  import("./pages/DemoPages.tsx").then((m) => ({ default: m.DemoHomePage })),
);
const DemoDiscoverPage = lazy(() =>
  import("./pages/DemoPages.tsx").then((m) => ({ default: m.DemoDiscoverPage })),
);
const DemoLibraryPage = lazy(() =>
  import("./pages/DemoPages.tsx").then((m) => ({ default: m.DemoLibraryPage })),
);
const DemoDetailPage = lazy(() =>
  import("./pages/DemoPages.tsx").then((m) => ({ default: m.DemoDetailPage })),
);
const DemoCollectionsPage = lazy(() =>
  import("./pages/DemoPages.tsx").then((m) => ({ default: m.DemoCollectionsPage })),
);
const DemoHistoryPage = lazy(() =>
  import("./pages/DemoPages.tsx").then((m) => ({ default: m.DemoHistoryPage })),
);
const DemoCalendarPage = lazy(() =>
  import("./pages/DemoPages.tsx").then((m) => ({ default: m.DemoCalendarPage })),
);
const DemoStatisticsPage = lazy(() =>
  import("./pages/DemoPages.tsx").then((m) => ({ default: m.DemoStatisticsPage })),
);
const DemoCommunityPage = lazy(() =>
  import("./pages/DemoPages.tsx").then((m) => ({ default: m.DemoCommunityPage })),
);
const DemoPluginsPage = lazy(() =>
  import("./pages/DemoPages.tsx").then((m) => ({ default: m.DemoPluginsPage })),
);

function DemoRoute({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-dvh items-center justify-center bg-canvas text-sm text-ink-secondary">
          Caricamento demo…
        </main>
      }
    >
      <DemoShell>{children}</DemoShell>
    </Suspense>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/demo"
          element={
            <DemoRoute>
              <DemoHomePage />
            </DemoRoute>
          }
        />
        <Route
          path="/demo/discover"
          element={
            <DemoRoute>
              <DemoDiscoverPage />
            </DemoRoute>
          }
        />
        <Route
          path="/demo/library"
          element={
            <DemoRoute>
              <DemoLibraryPage />
            </DemoRoute>
          }
        />
        <Route
          path="/demo/media/:mediaId"
          element={
            <DemoRoute>
              <DemoDetailPage />
            </DemoRoute>
          }
        />
        <Route
          path="/demo/collections"
          element={
            <DemoRoute>
              <DemoCollectionsPage />
            </DemoRoute>
          }
        />
        <Route
          path="/demo/history"
          element={
            <DemoRoute>
              <DemoHistoryPage />
            </DemoRoute>
          }
        />
        <Route
          path="/demo/calendar"
          element={
            <DemoRoute>
              <DemoCalendarPage />
            </DemoRoute>
          }
        />
        <Route
          path="/demo/statistics"
          element={
            <DemoRoute>
              <DemoStatisticsPage />
            </DemoRoute>
          }
        />
        <Route
          path="/demo/community"
          element={
            <DemoRoute>
              <DemoCommunityPage />
            </DemoRoute>
          }
        />
        <Route
          path="/demo/plugins"
          element={
            <DemoRoute>
              <DemoPluginsPage />
            </DemoRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
