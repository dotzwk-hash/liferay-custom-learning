import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/ui/Layout';
import { useProgress } from './hooks/useProgress';
import { HomePage } from './pages/HomePage';
import { ModulePage } from './pages/ModulePage';
import { DrillHubPage } from './pages/DrillHubPage';
import { ReferencePage } from './pages/ReferencePage';
import { LegalPage } from './pages/LegalPage';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(search);
    if (params.get('focus')) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, search]);
  return null;
}

function AppRoutes() {
  const {
    progress,
    setSelectedProgram,
    markSlideCompleted,
    recordAnswer,
    toggleBookmark,
    toggleGuides,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useProgress();

  return (
    <Layout
      selectedProgramId={progress.selectedProgramId}
      onSelectProgram={setSelectedProgram}
      showGuides={progress.showGuides}
      onToggleGuides={toggleGuides}
    >
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              progress={progress}
              onSelectProgram={setSelectedProgram}
              onExportJson={exportProgressJson}
              onImportJson={importProgressJson}
              onResetProgress={resetProgress}
            />
          }
        />
        <Route
          path="/module/:moduleId"
          element={
            <ModulePage
              progress={progress}
              onSelectProgram={setSelectedProgram}
              onCompleteSlide={markSlideCompleted}
              onRecordAnswer={recordAnswer}
              onToggleBookmark={toggleBookmark}
              onToggleGuides={toggleGuides}
            />
          }
        />
        <Route
          path="/drill"
          element={
            <DrillHubPage
              progress={progress}
              onRecordAnswer={recordAnswer}
              onToggleBookmark={toggleBookmark}
              onToggleGuides={toggleGuides}
            />
          }
        />
        <Route path="/reference" element={<ReferencePage />} />
        <Route path="/legal" element={<LegalPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  );
}

export default App;
