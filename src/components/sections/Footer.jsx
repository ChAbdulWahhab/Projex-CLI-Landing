import { motion as Motion } from "framer-motion";
import { Heart } from "lucide-react";
import { TextHoverEffect } from "../ui/text-hover-effect";

const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Templates", href: "#templates" },
      { label: "Docs", href: "https://github.com/ChAbdulWahhab/projex#readme" },
    ],
  },
  {
    title: "Developer",
    links: [
      { label: "GitHub", href: "https://github.com/ChAbdulWahhab/projex" },
      { label: "PyPI", href: "https://pypi.org/project/projex-cli/" },
      { label: "Changelog", href: "https://github.com/ChAbdulWahhab/projex/releases" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Twitter", href: "https://x.com/ch_abdul_wahhab" },
      { label: "Email", href: "mailto:ch.abdul.wah.hab@proton.me" },
      { label: "PyPI", href: "https://pypi.org/user/ch.abdul.wah.hab/" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(2,199,83,0.2)] bg-black px-4 pb-10 pt-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="mx-auto h-40 w-full">
          <TextHoverEffect text="PROJEX" duration={0.3} />
        </div>

        <div className="grid gap-10 text-center md:grid-cols-3 md:text-left">
          {footerColumns.map((column) => (
            <div key={column.title} className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                {column.title}
              </h3>
              <div className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <Motion.a
                    whileHover={{ x: 4 }}
                    key={link.label}
                    href={link.href}
                    className="text-sm text-white/65 transition-colors hover:text-brand">
                    {link.label}
                  </Motion.a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-sm text-white/50">
          <span>© 2026 Projex · All rights reserved · Developed by Ch. Abdul Wahab</span>
        </div>
      </div>
    </footer>
  );
}
