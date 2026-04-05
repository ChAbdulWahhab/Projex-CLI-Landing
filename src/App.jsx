import Hero, { StackLogos } from "./components/sections/Hero";
import Features from "./components/sections/Features";
import Templates from "./components/sections/Templates";
import HowItWorks from "./components/sections/HowItWorks";
import CodeShowcase from "./components/sections/CodeShowcase";
import CTA from "./components/sections/CTA";
import Footer from "./components/sections/Footer";
import ErrorBoundary from "./components/ErrorBoundary";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "./components/ui/resizable-navbar";
import { CosmicButton } from "./components/ui/cosmic-button";
import "./index.css";
import { useState } from "react";

const navItems = [
  { name: "Features", link: "#features" },
  { name: "Templates", link: "#templates" },
  { name: "How It Works", link: "#how-it-works" },
  { name: "GitHub", link: "https://github.com/ChAbdulWahhab/projex" },
];

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <ErrorBoundary>
      <main id="top" className="min-h-screen overflow-hidden bg-black font-sans selection:bg-[#02C753]/30 selection:text-[#02C753]">
        <div className="fixed inset-x-0 top-0 z-50 w-full px-4 py-4 pointer-events-none">
          <Navbar className="mx-auto max-w-7xl pointer-events-auto">
            <NavBody className="flex-row items-center justify-between">
              <a href="#top" className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1">
                <img src="/Projex-Logo.png" alt="Projex" className="h-8 w-8 rounded-md object-contain" />
                <span className="font-bold text-white ml-2 font-mono">Projex</span>
              </a>
              <NavItems items={navItems} />
              <div className="flex items-center gap-3">
                <CosmicButton href="https://pypi.org/project/projex-cli/#description" target="_blank">Get Started</CosmicButton>
              </div>
            </NavBody>

            <MobileNav className="flex-row items-center justify-between">
              <MobileNavHeader>
                <a href="#top" className="relative z-20 mr-2 flex items-center space-x-2 px-1 py-1">
                  <img src="/Projex-Logo.png" alt="Projex" className="h-8 w-8 rounded-md object-contain" />
                  <span className="font-bold text-white ml-2 font-mono">Projex</span>
                </a>
                <MobileNavToggle
                  isOpen={isMobileMenuOpen}
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                />
              </MobileNavHeader>
              <MobileNavMenu isOpen={isMobileMenuOpen}>
                <div className="flex flex-col items-center justify-center w-full space-y-4">
                  {navItems.map((item, idx) => (
                    <a
                      key={`mobile-link-${idx}`}
                      href={item.link}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="relative text-white/80 hover:text-[#02C753] transition-colors text-lg font-medium"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </MobileNavMenu>
            </MobileNav>
          </Navbar>
        </div>
        <Hero />
        <Features />
        <Templates />
        <HowItWorks />
        <StackLogos />
        <CodeShowcase />
        <CTA />
        <Footer />
      </main>
    </ErrorBoundary>
  );
}

export default App;
