/** The typed cover's title size: by its length, and by its longest word, so "MILLIONAIRES" or "ROCKEFELLER" fits across a
 *  phone-size cover without breaking in the middle (health check, 14 Dec 2026). */
export function mastClass(name: string): string {
  const longest = Math.max(0, ...name.split(/[\s\-/]+/).map((w) => w.length));
  return `lib-mast${name.length > 44 || longest >= 11 ? " lib-mast-xl" : name.length > 24 || longest >= 9 ? " lib-mast-l" : ""}`;
}
