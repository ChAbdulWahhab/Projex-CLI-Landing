import { motion as Motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Install Projex",
    description: "Bring the CLI into your environment with one pip command.",
    code: "pip install projex-cli",
  },
  {
    step: "02",
    title: "Create your project",
    description: "Choose the template, database, and auth style you want to start with.",
    code: "projex create my-api --template fastapi --db postgresql --auth jwt",
  },
  {
    step: "03",
    title: "Add more pieces",
    description: "Scaffold more resources as your service grows instead of wiring everything by hand.",
    code: "projex add model User --fields name:str,email:str",
  },
  {
    step: "04",
    title: "Launch faster",
    description: "Run the generated stack with Docker and ship with CI/CD already included.",
    code: "docker compose up",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-black px-4 py-24 md:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">Workflow</p>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            From install to launch in four steps
          </h2>
          <p className="mt-4 text-base leading-8 text-white/50">
            The generated path stays straightforward whether you are prototyping or starting a production service.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-[#02C753]/20" />

          {steps.map((step, index) => {
            return (
              <Motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                className="mb-12 flex items-start gap-8">
                <div className="relative z-10 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border border-[#02C753]/40 bg-black">
                  <span className="font-mono text-sm text-[#02C753]">{step.step}</span>
                </div>

                <div className="flex-1 text-left">
                  <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-white/50">
                    {step.description}
                  </p>
                  <div
                    className="mt-5 rounded-2xl border border-brand/20 bg-[#050505] px-4 py-3 font-mono text-sm text-brand overflow-x-auto whitespace-pre-wrap break-all sm:whitespace-nowrap"
                    style={{ fontFamily: "'Fira Code', 'Source Code Pro', monospace" }}
                  >
                    $ <code className="font-mono" style={{ fontFamily: "'Fira Code', monospace" }}>{step.code}</code>
                  </div>
                </div>
              </Motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
