import { useState } from "react";
import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  Navbar as ResizableNavbar,
  NavbarLogo,
  NavBody,
  NavItems,
} from "../ui/resizable-navbar";

const navItems = [
  { name: "Features", link: "#features" },
  { name: "Templates", link: "#templates" },
  { name: "How It Works", link: "#how-it-works" },
  { name: "Docs", link: "https://github.com/ChAbdulWahhab/projex#readme" },
  { name: "GitHub", link: "https://github.com/ChAbdulWahhab/projex" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <ResizableNavbar className="fixed inset-x-0 top-4 z-50 mx-auto max-w-6xl px-4">
      <NavBody className="max-w-5xl min-w-0 px-4 py-2">
        <NavbarLogo href="#top" src="/Projex-Logo.png" name="Projex" className="shrink-0" />
        <NavItems items={navItems} className="text-white/70 dark:text-white/70" />
      </NavBody>

      <MobileNav className="backdrop-blur-xl">
        <MobileNavHeader>
          <NavbarLogo href="#top" src="/Projex-Logo.png" name="Projex" />
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          className="bg-black text-white dark:bg-black">
          {navItems.map((item) => (
            <a
              key={item.link}
              href={item.link}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white/75 transition-colors hover:text-brand">
              {item.name}
            </a>
          ))}
        </MobileNavMenu>
      </MobileNav>
    </ResizableNavbar>
  );
}
