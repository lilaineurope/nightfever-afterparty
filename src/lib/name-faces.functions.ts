import { createServerFn } from "@tanstack/react-start";

/** Box pictures for a list of names, fetched when a page needs them (the Network's shared names, Lisa 14 Dec 2026:
 *  no round name chips there either). Each name gets its picture, or the placeholder kind (src/lib/name-face.server.ts). */
export const getNameFaces = createServerFn({ method: "POST" })
  .inputValidator((names: unknown) => (Array.isArray(names) ? names.map(String).slice(0, 400) : []))
  .handler(async ({ data }) => (await import("./name-face.server")).facesOf(data));
