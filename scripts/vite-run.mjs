// Runs one exported function of a module through Vite (so imports of pictures and @/ paths work) and prints its JSON.
// Usage: node scripts/vite-run.mjs <module path from the repo root> <exportName> [json args...]
import { createServer } from "vite";
const [mod, fn, ...args] = process.argv.slice(2);
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom", logLevel: "error" });
try {
  const m = await server.ssrLoadModule(mod);
  process.stdout.write(JSON.stringify(await m[fn](...args.map((a) => JSON.parse(a))), null, 1));
} catch (e) {
  console.error(e);
  process.exitCode = 1;
}
await server.close();
process.exit();
