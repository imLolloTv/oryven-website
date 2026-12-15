import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { DemoShell } from "./components/DemoShell.tsx";
import {
  DemoCalendarPage,
  DemoCollectionsPage,
  DemoCommunityPage,
  DemoDetailPage,
  DemoDiscoverPage,
  DemoHistoryPage,
  DemoHomePage,
  DemoLibraryPage,
  DemoPluginsPage,
  DemoStatisticsPage,
} from "./pages/DemoPages.tsx";
import { LandingPage } from "./pages/LandingPage.tsx";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/demo"
          element={
            <DemoShell>
              <DemoHomePage />
            </DemoShell>
          }
        />
        <Route
          path="/demo/discover"
          element={
            <DemoShell>
              <DemoDiscoverPage />
            </DemoShell>
          }
        />
        <Route
          path="/demo/library"
          element={
            <DemoShell>
              <DemoLibraryPage />
            </DemoShell>
          }
        />
        <Route
          path="/demo/media/:mediaId"
          element={
            <DemoShell>
              <DemoDetailPage />
            </DemoShell>
          }
        />
        <Route
          path="/demo/collections"
          element={
            <DemoShell>
              <DemoCollectionsPage />
            </DemoShell>
          }
        />
        <Route
          path="/demo/history"
          element={
            <DemoShell>
              <DemoHistoryPage />
            </DemoShell>
          }
        />
        <Route
          path="/demo/calendar"
          element={
            <DemoShell>
              <DemoCalendarPage />
            </DemoShell>
          }
        />
        <Route
          path="/demo/statistics"
          element={
            <DemoShell>
              <DemoStatisticsPage />
            </DemoShell>
          }
        />
        <Route
          path="/demo/community"
          element={
            <DemoShell>
              <DemoCommunityPage />
            </DemoShell>
          }
        />
        <Route
          path="/demo/plugins"
          element={
            <DemoShell>
              <DemoPluginsPage />
            </DemoShell>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
