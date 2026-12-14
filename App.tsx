import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Contact from './components/Contact';
import ScrollToTop from './components/ScrollToTop';
import BackToTop from './components/BackToTop';
import MagicBentoEffect from './components/MagicBentoEffect';
import SplashCursor from './components/SplashCursor';
import Analytics from './components/Analytics';
import { ThemeProvider, useTheme } from './components/ThemeContext';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Summit from './pages/Summit';
import Sponsorship from './pages/Sponsorship';
import ContactPage from './pages/ContactPage';
import Register from './pages/Register';
import PastInitiatives from './pages/PastInitiatives';
import DesignPro from './pages/DesignPro';

interface LayoutProps {
  children?: React.ReactNode;
}

// Routes that render their own full-screen chrome (nav/footer) and should
// skip the shared site Navbar/Contact footer.
const CHROMELESS_ROUTES = ['/designpro'];

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const { resolvedTheme } = useTheme();
  const isChromeless = CHROMELESS_ROUTES.includes(location.pathname);
  // Render a compact footer on the Contact page since it already displays contact info
  const isContactPage = location.pathname === '/contact';

  if (isChromeless) {
    return (
      <div className="min-h-[100dvh] bg-black overflow-x-clip">
        <ScrollToTop />
        <Analytics />
        {children}
      </div>
    );
  }

  return (
    <div className="relative min-h-[100dvh] bg-canvas text-ink font-sans selection:bg-saffron-100 selection:text-saffron-900 dark:selection:bg-saffron-400/25 dark:selection:text-saffron-100 overflow-x-clip flex flex-col">
      <SplashCursor
        colors={['#10b981', '#ffffff', '#f97316']}
        rainbow={false}
        size={0.14}
        force={0.56}
        swirl={0.7}
        trail={0.2}
        clickSplash
        colorSpeed={0.245}
        intensity={0.07}
        momentum={0.7}
        glow={0.14}
        quality="high"
        theme={resolvedTheme}
        contained
      />
      <ScrollToTop />
      <Analytics />
      <Navbar />

      <main className="flex-grow">
        {children}
      </main>

      {!isChromeless && <Contact compact={isContactPage} />}
      <BackToTop />
      <MagicBentoEffect />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/summit" element={<Summit />} />
          <Route path="/sponsorship" element={<Sponsorship />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/past-initiatives" element={<PastInitiatives />} />
          <Route path="/designpro" element={<DesignPro />} />
        </Routes>
      </Layout>
    </Router>
    </ThemeProvider>
  );
}

export default App;
