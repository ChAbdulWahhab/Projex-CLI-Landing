import {
  Container,
  Database,
  GitBranch,
  Layers,
  Shield,
  Zap,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { SparklesCore } from "../ui/sparkles";
import { BentoGrid, BentoGridItem } from "../ui/bento-grid";
import { HoverBorderGradient } from "../ui/HoverBorderGradient";

const features = [
  {
    title: "Quick Setup",
    description: "Generate a complete production-ready project structure in seconds with sane defaults and zero setup drift.",
    icon: <Zap className="h-5 w-5 text-[#02C753]" />,
    className: "md:col-span-2",
  },
  {
    title: "Framework Templates",
    description: "FastAPI, Django, Flask, Bottle, Pyramid, Tornado, Sanic, and CherryPy — all production-ready from day one.",
    icon: <Layers className="h-5 w-5 text-[#02C753]" />,
    className: "md:col-span-1",
  },
  {
    title: "Docker Ready",
    description: "Dockerfile and docker-compose ship with every scaffold. Containers and compose files configured automatically.",
    icon: <Container className="h-5 w-5 text-[#02C753]" />,
    className: "md:col-span-1",
  },
  {
    title: "Built-in Auth",
    description: "JWT, OAuth2, API Key, and Basic Auth come pre-wired. Protected routes and password hashing included.",
    icon: <Shield className="h-5 w-5 text-[#02C753]" />,
    className: "md:col-span-1",
  },
  {
    title: "Database Support",
    description: "PostgreSQL, MySQL, MongoDB, SQLite, Redis — choose your store and get starter config already mapped to your app.",
    icon: <Database className="h-5 w-5 text-[#02C753]" />,
    className: "md:col-span-1",
  },
  {
    title: "CI/CD Included",
    description: "GitHub Actions, GitLab CI, and CircleCI workflow files for testing, linting, and deploy automation ship from the start.",
    icon: <GitBranch className="h-5 w-5 text-[#02C753]" />,
    className: "md:col-span-2",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative overflow-hidden bg-black px-4 py-24 md:px-6">
      <div className="absolute inset-0 z-0 h-full w-full">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="h-full w-full"
          particleColor="#02C753"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">Why Projex</p>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Everything your starter should already know
          </h2>
          <p className="mt-4 text-base leading-8 text-white/50">
            Projex bakes in the practical pieces teams repeatedly rebuild by hand.
          </p>
        </div>

        <BentoGrid className="md:auto-rows-[18rem]">
          {features.map((feature) => {
            return (
              <HoverBorderGradient
                key={feature.title}
                containerClassName={cn("rounded-2xl bg-black", feature.className)}
                className="p-6 bg-black"
                as="div"
              >
                <BentoGridItem
                  title={feature.title}
                  description={feature.description}
                  className="bg-black border-none p-0 shadow-none hover:bg-black hover:shadow-none overflow-visible"
                  header={null}
                  icon={feature.icon}
                />
              </HoverBorderGradient>
            );
          })}
        </BentoGrid>
      </div>
    </section>
  );
}
