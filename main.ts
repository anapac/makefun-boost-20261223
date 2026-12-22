// Wednesday boost ledger for the 23 December 2026 round.
// Reads the submitted post list and writes a small summary file.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = process.env.MAKEFUN_BOT_DIR ?? ".";
const raw = readFileSync(join(root, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts: string[] };
const links = parsed.posts.filter((p) => p.includes("/status/"));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "out");
mkdirSync(outDir, { recursive: true });
const stamp = "round boost-x-daily-20261222-2000, posted 2026-12-23";
const lines = [stamp, ...links.map((link, i) => `slot ${i + 1}: ${link}`)];
writeFileSync(join(outDir, "wednesday.txt"), lines.join("\n") + "\n");
console.log(`Wednesday ledger holds ${links.length} post link(s)`);
