import { useState } from "react";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

export type InstagramPost = { id: string; label: string };

/** "From @<account>" (Lisa, 14 Dec 2026, Leigh Bowery: "can we embed the instagram account pictures somehow" - picked
 *  "Yes, click-to-load box"): a few hand-picked posts from the account, shown through Instagram's own embed so the
 *  pictures stay on Instagram with the account credited - we never copy them. Nothing loads from Instagram (no script, no
 *  cookies) until a visitor presses a tile or "Show all", the same way the YouTube boxes wait for ▶. */
export function InstagramBox({ account, posts, by }: { account: string; posts: InstagramPost[]; by?: string | undefined }) {
  const [on, setOn] = useState<string[]>([]);
  if (posts.length === 0) return null;
  const all = on.length === posts.length;
  const show = (id: string) => setOn((o) => (o.includes(id) ? o : [...o, id]));
  return (
    <section aria-labelledby="instagram-box" className="border-2 border-[#111] bg-[#fbf8f1] p-6 shadow-[6px_7px_0_#111] max-sm:p-4">
      <h2 id="instagram-box" className={`${h} text-center`}>
        From{" "}
        <a href={`https://www.instagram.com/${account}/`} target="_blank" rel="noopener" className="underline decoration-pink/40 underline-offset-4 transition-colors hover:text-[#111]">
          @{account}
        </a>
      </h2>
      {by && <p className="mt-2 text-center font-[family-name:var(--font-mono-body)] text-xs text-[#6b6460]">{by}</p>}
      <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <li key={p.id} className="border-2 border-[#111] bg-white shadow-[4px_5px_0_#111]">
            {on.includes(p.id) ? (
              <iframe
                src={`https://www.instagram.com/p/${p.id}/embed/captioned/`}
                title={`${p.label} - a post by @${account} on Instagram`}
                loading="lazy"
                className="block h-[640px] w-full border-0 bg-white"
                allowTransparency
              />
            ) : (
              <button
                type="button"
                onClick={() => show(p.id)}
                className="group flex h-[13rem] w-full flex-col justify-between bg-[linear-gradient(135deg,#ff2e88_0%,#f8a1c4_55%,#fbf8f1_100%)] p-4 text-left"
                aria-label={`Show the Instagram post: ${p.label}`}
              >
                <span className="font-[family-name:var(--font-mono-body)] text-[11px] uppercase tracking-wide text-[#111]">Instagram · @{account}</span>
                <span className="text-lg font-black uppercase leading-tight text-[#111]">{p.label}</span>
                <span className="inline-flex w-fit items-center gap-2 border-2 border-[#111] bg-white px-3 py-1 text-sm font-semibold text-[#111] shadow-[3px_3px_0_#111] transition-transform group-hover:-translate-y-0.5">
                  ▶ Show the post
                </span>
              </button>
            )}
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        {!all && (
          <button
            type="button"
            onClick={() => setOn(posts.map((p) => p.id))}
            className="border-2 border-[#111] bg-[#111] px-4 py-2 text-sm font-semibold text-white shadow-[3px_3px_0_#ff2e88] transition-transform hover:-translate-y-0.5"
          >
            Show all {posts.length} posts
          </button>
        )}
        <p className="font-[family-name:var(--font-mono-body)] text-xs text-[#6b6460]">Loads from Instagram only when you press - the pictures stay theirs.</p>
      </div>
    </section>
  );
}
