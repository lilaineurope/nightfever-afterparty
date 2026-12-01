import { createServerFn } from "@tanstack/react-start";

/** The redesigned AFTERPARTY page's data (src/lib/afterparty-v2.server.ts), fetched only when the hidden switch is on
 *  (?redesign), so the live page's weight doesn't change. */
export const getAfterpartyV2 = createServerFn({ method: "GET" })
  .inputValidator((id: unknown) => String(id))
  .handler(async ({ data }) => (await import("./afterparty-v2.server")).afterpartyV2(data));
