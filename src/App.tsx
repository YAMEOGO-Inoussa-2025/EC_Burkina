import { Footer } from './components/layout/Footer';
import { Header } from './components/navigation/Header';
import { FloatingActions } from './components/ui/FloatingActions';
import { RouterProvider, useRouter } from './hooks/useRouter';
import { AboutPage } from './pages/AboutPage';
import { CataloguePage } from './pages/CataloguePage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LegalNoticePage } from './pages/LegalNoticePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { QuotePage } from './pages/QuotePage';
import { RealisationsPage } from './pages/RealisationsPage';
import { ServicesPage } from './pages/ServicesPage';

function AppShell() {
  const { currentPath } = useRouter();

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage />;
      case '/services':
        return <ServicesPage />;
      case '/catalogue':
        return <CataloguePage />;
      case '/realisations':
        return <RealisationsPage />;
      case '/a-propos':
        return <AboutPage />;
      case '/devis':
        return <QuotePage />;
      case '/contact':
        return <ContactPage />;
      case '/mentions-legales':
        return <LegalNoticePage />;
      case '/politique-de-confidentialite':
        return <PrivacyPolicyPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
