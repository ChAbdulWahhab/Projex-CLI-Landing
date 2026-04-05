import { motion as Motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CosmicButton } from "../ui/cosmic-button";
import { Meteors } from "../ui/Meteors";

export default function CTA() {
  return (
    <section className="bg-black px-4 py-24 md:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-brand/20 bg-white/[0.03] px-6 py-16 text-center shadow-[0_0_70px_rgba(2,199,83,0.1)] sm:px-10">
          <Meteors number={22} />

          <p className="relative z-10 text-sm uppercase tracking-[0.3em] text-white/40">
            Get Started
          </p>
          <h2 className="relative z-10 mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            Stop rebuilding boilerplate.
            <span className="block text-brand">Start shaping the actual product.</span>
          </h2>
          <p className="relative z-10 mx-auto mt-5 max-w-2xl text-base leading-8 text-white/50">
            Install the CLI, pick a template, and move straight into the part of the work your team actually cares about.
          </p>

          <div className="relative z-10 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CosmicButton href="#hero">
              Get Started
            </CosmicButton>

            <Motion.a
              whileHover={{ y: -2 }}
              href="https://github.com/ChAbdulWahhab/projex"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/70 underline-offset-8 transition-colors hover:text-brand hover:underline">
              <ArrowUpRight className="h-4 w-4" />
              Star on GitHub
            </Motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
