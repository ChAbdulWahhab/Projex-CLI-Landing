import { Terminal } from "../ui/terminal";

export default function CodeShowcase() {
  return (
    <section className="w-full py-10 md:py-20" id="terminal">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm text-white/40 uppercase tracking-widest mb-3">Live Demo</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">See It In Action</h2>
          <p className="text-white/50 max-w-xl mx-auto">One command. Complete production setup.</p>
        </div>
        <Terminal
          className="h-[450px]"
          commands={[
            "projex create my-api --template fastapi --db postgresql --auth jwt --style full",
            "projex add model User --fields name:str,email:str,age:int",
            "projex add cicd --provider github",
            "docker-compose up",
          ]}
          outputs={{
            0: [
              "✔ Creating project structure...",
              "✔ Setting up FastAPI with async support...",
              "✔ Configuring PostgreSQL with SQLAlchemy ORM...",
              "✔ Adding JWT authentication with bcrypt...",
              "✔ Generating Dockerfile and docker-compose.yml...",
              "✔ Setting up pytest configuration...",
              "✔ Initializing git repository...",
              "🚀 Project ready! cd my-api && docker-compose up",
            ],
            1: [
              "✔ Detected FastAPI project.",
              "✔ Generated app/models/user.py with SQLAlchemy model.",
              "✔ Updated __init__.py exports.",
            ],
            2: [
              "✔ Created .github/workflows/ci.yml",
              "✔ Added test, lint, and build jobs.",
            ],
            3: [
              "✔ Starting FastAPI container...",
              "✔ Starting PostgreSQL container...",
              "✔ All services running on http://localhost:8000",
            ],
          }}
          typingSpeed={40}
          delayBetweenCommands={800}
        />
      </div>
    </section>
  );
}
