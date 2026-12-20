import { text, label, anim, sq, rollNumber, ring, shapes, deco, fmt } from "../render/svg.mjs";
import { LOUD, PAL, R } from "../render/theme.mjs";
import { W } from "./kit.mjs";

const C = LOUD.oss;

// Every pull request the user authored, public and private. Only counts are stored: repo names never
// reach the snapshot, so private projects stay private.
export function tiles({ stats }) {
  const o = stats.prs;
  if (!o || !o.opened) return [];
  return [{ key: "oss", slot: "full", href: `https://github.com/pulls?q=is%3Apr+author%3A${stats.login}`, alt: `${fmt(o.merged)} of ${fmt(o.opened)} pull requests merged across ${o.repoCount} projects`, draw: () => draw(o) }];
}

function draw(o) {
  const w = W.full, h = 300, P = R.pad + 12;
  const rate = o.merged / o.opened;
  let b = anim(label(P, P + 14, "Pull requests · every project, public and private", { fill: C.sub }), "rise");

  // left: ring with the merge rate
  const rr = 74, rcx = P + rr + 6, rcy = h / 2 + 18;
  b += anim(
    ring(rcx, rcy, rr, rate, { color: PAL.ink, track: "rgba(18,18,18,.15)", sw: 16, delay: 0.35 }) +
      text(rcx, rcy + 10, `${Math.round(rate * 100)}%`, { f: "display", size: 38, fill: C.fg, anchor: "middle" }) +
      label(rcx, rcy + 30, "merged", { fill: C.sub, size: 9.5, anchor: "middle" }),
    "pop"
  );

  // middle: big numbers
  const mx = rcx + rr + 40;
  b += anim(rollNumber(mx - 3, P + 30 + 72, fmt(o.merged), { size: 90, fill: C.fg, delay: 0.3 }), "rise");
  b += anim(text(mx, P + 30 + 72 + 30, "pull requests merged", { f: "display", size: 24, fill: C.fg }), "rise");
  b += anim(text(mx, P + 30 + 72 + 54, `${fmt(o.opened)} opened · ${o.repoCount} projects`, { f: "mono", size: 12, fill: C.sub }), "rise");

  // right: split by visibility, counts only
  const lx = 590, lw = w - lx - R.pad, lh = h - R.pad * 2 - 20, ly = R.pad + 20;
  let c = sq(0, 0, lw, lh, { fill: PAL.ink, opacity: 0.1 });
  c += label(16, 26, "Where they were opened", { fill: C.sub, size: 9.5 });
  const rows = [
    ["Public repos", o.publicOpened],
    ["Private repos", o.privateOpened],
  ];
  const max = Math.max(1, ...rows.map(([, n]) => n));
  rows.forEach(([name, n], i) => {
    const yy = 64 + i * 56;
    c += text(16, yy, name, { f: "semibold", size: 13, fill: C.fg });
    c += text(lw - 16, yy, fmt(n), { f: "mono", size: 13, fill: C.fg, anchor: "end" });
    c += sq(16, yy + 12, lw - 32, 6, { r: "pill", fill: PAL.ink, opacity: 0.12 });
    c += `<g class="sweep" style="animation-delay:${(0.7 + i * 0.1).toFixed(2)}s">${sq(16, yy + 12, Math.max(6, ((lw - 32) * n) / max), 6, { r: "pill", fill: PAL.ink })}</g>`;
  });
  c += label(16, lh - 18, `${fmt(o.merged)} merged of ${fmt(o.opened)} opened`, { fill: C.sub, size: 9.5 });
  b += anim(c, "rise", lx, ly);

  const decor =
    deco(shapes.blob(lx - 40, h, 140, PAL.blue, 0.35), "fade", 0) +
    deco(shapes.squiggle(mx, 26, 160, 6, PAL.ink, 6, 3, 0.2), "fade", 0.3) +
    deco(shapes.wedge(w, h, 44, PAL.lime, 180, 270), "drift", 0.35) +
    deco(shapes.sparkle(lx - 30, 56, 14, PAL.ink), "spin", 0.5) +
    shapes.grain(w, h, 0.06);
  return { w, h, body: b, decor, bg: C.bg, title: `Pull requests: ${fmt(o.merged)} merged of ${fmt(o.opened)} opened in ${o.repoCount} projects` };
}
