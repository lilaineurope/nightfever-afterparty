import { createServerFn } from "@tanstack/react-start";

/** /games: Lisa's trail (src/lib/trails.server.ts, page weight 28 Nov 2026). */
export const getLisasTrail = createServerFn({ method: "GET" }).handler(async () => (await import("./trails.server")).lisasTrail());
/** /trail: every guest's name dropped in another AFTERPARTY (src/lib/trails.server.ts, page weight 28 Nov 2026). */
export const getTrailDrops = createServerFn({ method: "GET" }).handler(async () => (await import("./trails.server")).trailDrops());
