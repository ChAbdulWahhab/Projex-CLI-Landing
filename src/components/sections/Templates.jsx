import { InfiniteMovingCards } from "../ui/InfiniteMovingCards";

const templates = [
  {
    quote: "Modern, async-first API scaffolding with docs, validation, and sensible production structure.",
    name: "FastAPI",
    title: "projex create my-api --template fastapi",
  },
  {
    quote: "A batteries-included app starter with admin, ORM, migrations, and clean project organization.",
    name: "Django",
    title: "projex create my-site --template django",
  },
  {
    quote: "Lightweight Flask scaffolding with extensions, auth, CORS, and deployment-friendly defaults.",
    name: "Flask",
    title: "projex create my-app --template flask",
  },
  {
    quote: "Async scaffolds for real-time endpoints, background jobs, and event-heavy services.",
    name: "Sanic",
    title: "projex create my-fast-api --template sanic",
  },
  {
    quote: "Tornado-ready structures for websockets, polling, and services that need responsive concurrency.",
    name: "Tornado",
    title: "projex create my-realtime --template tornado",
  },
  {
    quote: "Minimal CherryPy starter output with just enough structure for durable, maintainable services.",
    name: "CherryPy",
    title: "projex create my-server --template cherrypy",
  },
  {
    quote: "Bottle starter templates for tiny services that still deserve consistent structure and tooling.",
    name: "Bottle",
    title: "projex create my-service --template bottle",
  },
  {
    quote: "Pyramid scaffolding with modular organization for teams building larger, more layered applications.",
    name: "Pyramid",
    title: "projex create my-app --template pyramid",
  },
];

export default function Templates() {
  return (
    <section
      id="templates"
      className="flex w-full flex-col items-center justify-center overflow-hidden bg-black px-4 py-24 md:px-6">
      <div className="mb-12 w-full px-4 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">Templates</p>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Eight frameworks, one command
          </h2>
          <p className="mt-4 text-base leading-8 text-white/50">
            Pick the stack you want and let the generator handle the repetitive structure.
          </p>
        </div>
      </div>

      <div className="flex w-full flex-col items-center gap-6">
        <InfiniteMovingCards 
          items={templates} 
          direction="right" 
          speed="slow" 
          mobileSpeed="normal" 
        />
        <div className="hidden w-full md:flex md:flex-col md:items-center">
          <InfiniteMovingCards 
            items={[...templates].reverse()} 
            direction="left" 
            speed="slow" 
          />
        </div>
      </div>
    </section>
  );
}
