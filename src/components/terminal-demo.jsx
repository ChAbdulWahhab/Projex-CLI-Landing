import {
  Terminal,
  TerminalInput,
  TerminalOutput,
} from "@/components/ui/terminal";

export default function TerminalDemo() {
  return (
    <section className="w-full py-4">
      <Terminal>
        <TerminalInput>
          projex create production-api --template fastapi --db postgresql --auth jwt --style full
        </TerminalInput>
        <TerminalOutput>Scaffolding project structure...</TerminalOutput>
        <TerminalOutput>
          Configuring FastAPI, SQLAlchemy, JWT auth, and Docker...
        </TerminalOutput>
        <TerminalOutput>Adding CI workflows and environment templates...</TerminalOutput>
        <TerminalOutput>Project generation complete.</TerminalOutput>
        <TerminalInput>cd production-api</TerminalInput>
        <TerminalOutput>Entering generated workspace...</TerminalOutput>
        <TerminalInput>docker compose up</TerminalInput>
        <TerminalOutput>Starting services on localhost...</TerminalOutput>
        <TerminalOutput>API ready.</TerminalOutput>
      </Terminal>
    </section>
  );
}
