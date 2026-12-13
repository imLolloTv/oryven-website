import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { DemoShell } from "./components/DemoShell.tsx";
import {
  DemoCalendarPage,
  DemoCollectionsPage,
  DemoDetailPage,
  DemoHomePage,
  DemoLibraryPage,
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
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
