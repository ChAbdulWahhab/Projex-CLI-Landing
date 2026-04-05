import { motion as Motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Spotlight } from "../ui/Spotlight";
import { CosmicButton } from "../ui/cosmic-button";
import { InfiniteMovingCards } from "../ui/InfiniteMovingCards";

const stats = [
  { value: "8", label: "Frameworks" },
  { value: "5", label: "Databases" },
  { value: "15+", label: "Commands" },
];

const frameworkLogos = [
  { name: "FastAPI", src: "https://cdn.simpleicons.org/fastapi/02C753" },
  { name: "Django", src: "https://cdn.simpleicons.org/django/ffffff" },
  { name: "Flask", src: "https://cdn.simpleicons.org/flask/ffffff" },
  { name: "Bottle", src: "https://avatars.githubusercontent.com/u/1019799?s=200&v=4" },
  { name: "Tornado", src: "https://newrelic.com/sites/default/files/quickstarts/images/icons/tornado--logo.svg" },
  { name: "Sanic", src: "https://avatars.githubusercontent.com/u/25215992?s=280&v=4" },
  { name: "Docker", src: "https://cdn.simpleicons.org/docker/2496ED" },
  { name: "PostgreSQL", src: "https://cdn.simpleicons.org/postgresql/ffffff" },
  { name: "MongoDB", src: "https://cdn.simpleicons.org/mongodb/47A248" },
  { name: "Redis", src: "https://cdn.simpleicons.org/redis/FF4438" },
  { name: "MySQL", src: "https://cdn.simpleicons.org/mysql/ffffff" },
  { name: "GitHub", src: "https://cdn.simpleicons.org/github/ffffff" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 pb-16 pt-32 md:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_24%,#000_82%)]" />
      <Spotlight className="-top-24 left-1/2 h-[200%] w-[170%] -translate-x-1/2 opacity-90 md:-top-32 md:h-[170%] md:w-[120%]" fill="#02C753" />
      <Spotlight className="left-[18%] top-10 h-[140%] w-[80%] opacity-60" fill="#8af2b1" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 inline-flex items-center gap-3 rounded-full border border-brand/25 bg-white/[0.03] px-4 py-2 text-sm text-white/70 shadow-[0_0_35px_rgba(2,199,83,0.12)]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
          </span>
          v4.0.1 — Now on PyPI
        </Motion.div>

        <h1 className="max-w-5xl text-4xl font-bold leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Generate Production-Ready Python Projects Instantly
        </h1>

        <Motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.45 }}
          className="mt-8 max-w-2xl text-base leading-8 text-white/50 sm:text-lg md:text-xl">
          Skip the boring setup. Projex generates complete boilerplates for FastAPI, Django, Flask and 5 more frameworks — with Docker, auth, and CI/CD included.
        </Motion.p>

        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.45 }}
          className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
          <CosmicButton
            as="button"
            onClick={() => window.open("https://pypi.org/project/projex-cli/#description", "_blank")}
            className="shrink-0">
            <span className="font-mono text-sm sm:text-base">pip install projex-cli</span>
          </CosmicButton>

          <Motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            href="https://github.com/ChAbdulWahhab/projex"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm text-white/75 transition-colors hover:border-brand/40 hover:text-brand">
            <ArrowUpRight className="h-4 w-4" />
            View on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </Motion.a>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.45 }}
          className="mt-16 grid w-full max-w-3xl grid-cols-1 gap-4 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="text-4xl font-bold text-[#02C753]">{stat.value}</span>
              <span className="text-sm uppercase tracking-[0.2em] text-white/40">
                {stat.label}
              </span>
            </div>
          ))}
        </Motion.div>
      </div>
    </section>
  );
}

export function StackLogos() {
  return (
    <div className="flex items-center justify-center w-full py-12 bg-black overflow-hidden border-t border-white/5">
      <div className="w-full max-w-6xl mx-auto">
        <p className="text-xs text-white/30 uppercase tracking-widest text-center mb-4 px-4">Works with your stack</p>
        <InfiniteMovingCards
          items={frameworkLogos.map(logo => ({
            quote: (
              <div className="flex flex-col items-center justify-center gap-2 px-2 sm:px-6 h-full">
                <img src={logo.src} alt={logo.name} className="h-10 w-10 sm:h-16 sm:w-16 object-contain rounded-full" />
                <span className="text-[10px] sm:text-xs text-white/40 font-mono mt-2">{logo.name}</span>
              </div>
            ),
            name: "",
            title: ""
          }))}
          direction="right"
          speed="normal"
          pauseOnHover={true}
          className="[mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]"
        />
      </div>
    </div>
  );
}
