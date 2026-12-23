import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ToastProvider } from './components/ui/ToastContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { HistoryPage } from './pages/HistoryPage';
import { InfrastructurePage } from './pages/InfrastructurePage';
import { SolutionsPage } from './pages/SolutionsPage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { SegmentsPage } from './pages/SegmentsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { getSolutionBySlug } from './data/solutions';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Com4 Data Center — Quando nada pode falhar.',
  '/a-com4': 'A Com4 — História, Engenharia N3 e Cultura | Com4 Data Center',
  '/a-com4/historia': 'Nossa História Completa (1971–2026) | Com4 Data Center',
  '/infraestrutura': 'Infraestrutura — Sala Cofre, N+1, DCI e Monitoramento | Com4 Data Center',
  '/solucoes': 'Soluções — Nuvem, Servidor e Conectividade | Com4 Data Center',
  '/segmentos': 'Segmentos Atendidos | Com4 Data Center',
  '/contato': 'Diagnóstico e Contato | Com4 Data Center',
  '/privacidade': 'Política de Privacidade | Com4 Data Center',
};

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname.startsWith('/solucoes/')) {
      const slug = pathname.replace('/solucoes/', '');
      const sol = getSolutionBySlug(slug);
      document.title = sol
        ? `${sol.name} — ${sol.categoryName} | Com4 Data Center`
        : ROUTE_TITLES['/solucoes'];
    } else {
      document.title = ROUTE_TITLES[pathname] ?? ROUTE_TITLES['/'];
    }

    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ToastProvider>
        <RouteEffects />
        <a href="#main-content" className="skip-link">
          Ir para o conteúdo principal
        </a>
        <Header />
        <main id="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/a-com4" element={<AboutPage />} />
            <Route path="/a-com4/historia" element={<HistoryPage />} />
            <Route path="/infraestrutura" element={<InfrastructurePage />} />
            <Route path="/solucoes" element={<SolutionsPage />} />
            <Route path="/solucoes/:slug" element={<SolutionDetailPage />} />
            <Route path="/segmentos" element={<SegmentsPage />} />
            <Route path="/contato" element={<ContactPage />} />
            <Route path="/privacidade" element={<PrivacyPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
