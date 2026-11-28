import { createServerFn } from "@tanstack/react-start";

/** A fresh pub quiz from the whole A–Z, made on the server (src/lib/quiz.ts, page weight 28 Nov 2026), so the quiz page
 *  doesn't download the whole A–Z. */
export const getQuiz = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => {
    const { seed, count } = (d ?? {}) as { seed?: unknown; count?: unknown };
    return { seed: Number(seed) || 0, count: Math.min(50, Math.max(1, Number(count) || 10)) };
  })
  .handler(async ({ data }) => (await import("./quiz")).generateQuiz(data.seed, data.count));
