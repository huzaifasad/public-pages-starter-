// Starts the production build on a free port, for the check scripts.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";

export async function startServer() {
  if (!existsSync(".next/BUILD_ID")) throw new Error("Run npm run build first.");
  const port = await new Promise((resolve) => {
    const probe = createServer().listen(0, () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
  const base = `http://localhost:${port}`;
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(port)],
    { stdio: "ignore" },
  );
  for (let i = 0; i < 120; i++) {
    try {
      await fetch(base);
      return { base, stop: () => server.kill() };
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  server.kill();
  throw new Error("The production server did not start.");
}
