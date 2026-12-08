// Daily IndexNow ping (Lisa 8 Dec 2026, "Bing + IndexNow"): run by .github/workflows/indexnow.yml.
// Reads the LIVE sitemap and tells IndexNow (Bing, Yandex, Seznam, Naver...) about every page whose
// <lastmod> is today or yesterday (UTC), so changes reach Bing without anyone remembering a step.
// To make every page of a kind count as changed, bump KIND_CHANGED in src/lib/sitemap-dates.ts.
// `node scripts/indexnow-daily.mjs --all` sends every sitemap URL; `--dry` only prints the count.
const HOST = "nightfever-afterparty.com";
const KEY = "82d7429e91091acfe544cce5772c1ace"; // public/<KEY>.txt must stay live

/** Sitemap entries ({loc, lastmod}) changed on or after `since` (YYYY-MM-DD); all when since is null. */
export function changedUrls(xml, since) {
  const out = [];
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = /<loc>([^<]+)<\/loc>/.exec(m[1])?.[1];
    const lastmod = /<lastmod>([^<]+)<\/lastmod>/.exec(m[1])?.[1]?.slice(0, 10);
    if (!loc || !loc.startsWith(`https://${HOST}/`)) continue;
    if (since === null || (lastmod && lastmod >= since)) out.push(loc);
  }
  return out;
}

/** YYYY-MM-DD for `days` days before `now` (UTC). */
export const daysAgo = (now, days) => new Date(now.getTime() - days * 864e5).toISOString().slice(0, 10);

async function main() {
  const args = process.argv.slice(2);
  const all = args.includes("--all");
  const dry = args.includes("--dry");
  const res = await fetch(`https://${HOST}/sitemap.xml?indexnow=${Date.now()}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`sitemap.xml answered ${res.status}`);
  const urlList = changedUrls(await res.text(), all ? null : daysAgo(new Date(), 1)).slice(0, 10000);
  console.log(`${urlList.length} changed page(s)${all ? " (all)" : " since yesterday"}`);
  if (!urlList.length || dry) return;
  const key = await fetch(`https://${HOST}/${KEY}.txt`, { cache: "no-store" });
  if (!key.ok || (await key.text()).trim() !== KEY) throw new Error("IndexNow key file is not live");
  const ping = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  console.log(`IndexNow answered ${ping.status}`);
  if (ping.status >= 300) throw new Error(await ping.text());
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
