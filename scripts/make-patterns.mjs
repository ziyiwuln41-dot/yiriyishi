// Draws each week's decorative patterns as transparent PNGs in public/patterns/.
// Emails can't rely on SVG, so these are rendered once at 2x and served as images.
//   node scripts/make-patterns.mjs
import { Resvg } from "@resvg/resvg-js";
import fs from "node:fs";
import { PALETTES } from "../lib/palettes.mjs";

const OUT = new URL("../public/patterns/", import.meta.url);
fs.mkdirSync(OUT, { recursive: true });

function png(name, w, h, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
  const out = new Resvg(svg, { fitTo: { mode: "width", value: w * 2 } }).render().asPng();
  fs.writeFileSync(new URL(name, OUT), out);
}
const repeat = (n, step, f) => Array.from({ length: n }, (_, i) => f(i * step, i)).join("");

// ── 楚漆 · 云气纹: the flowing cloud scrolls painted on Chu lacquerware ──
function chuPatterns(name) {
  const { accent: red, ink, gold } = PALETTES[name].light;
  const cloud = gold || red; // clouds in gold when the palette has it, rules in ruby
  const dark = PALETTES[name].light.page < "#5"; // a dark page needs a brighter tile
  const curl = (x, y, s = 1, flip = 1, c = cloud) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">
    <path d="M-60 18 C-40 18 -30 -14 0 -14 C22 -14 30 6 16 14 C6 20 -4 10 4 4 C9 1 13 6 10 9" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M10 -14 C30 -26 52 -20 58 -4 C62 8 50 14 44 8 C40 4 44 -1 48 1" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="-48" cy="6" r="2.2" fill="${gold ? red : ink}"/></g>`;
  png(`${name}-band.png`, 600, 64,
    `<g opacity="${gold ? 0.85 : 0.55}">
      <line x1="0" y1="6" x2="600" y2="6" stroke="${gold ? red : ink}" stroke-width="${gold ? 2 : 1}"/>
      <line x1="0" y1="10" x2="600" y2="10" stroke="${cloud}" stroke-width="0.8"/>
      ${repeat(6, 120, (x, i) => curl(x + 66, 38, 0.82, i % 2 ? -1 : 1))}
      <line x1="0" y1="58" x2="600" y2="58" stroke="${cloud}" stroke-width="0.8"/>
    </g>`);
  png(`${name}-divider.png`, 300, 28,
    `<defs><linearGradient id="f" x1="0" x2="1"><stop offset="0" stop-color="${cloud}" stop-opacity="0"/><stop offset="1" stop-color="${cloud}" stop-opacity="0.7"/></linearGradient>
     <linearGradient id="g" x1="1" x2="0"><stop offset="0" stop-color="${cloud}" stop-opacity="0"/><stop offset="1" stop-color="${cloud}" stop-opacity="0.7"/></linearGradient></defs>
     <rect x="0" y="13.5" width="105" height="1" fill="url(#f)"/><rect x="195" y="13.5" width="105" height="1" fill="url(#g)"/>
     <g opacity="0.85">${curl(150, 16, 0.55)}</g>`);
  png(`${name}-mark.png`, 200, 140, `<g opacity="${gold ? 0.2 : 0.13}">${curl(104, 70, 1.35)}${curl(70, 112, 0.8, -1)}</g>`);
  if (name === "chuqi_sajin") {
    // 洒金: irregular flecks of gold leaf scattered over the paper.
    let r = 7; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
    const flecks = Array.from({ length: 46 }, () => { const x = rnd() * 220, y = rnd() * 220, s = 0.8 + rnd() * 2.6, a = rnd() * 180;
      return `<rect x="${x}" y="${y}" width="${s}" height="${s * (0.5 + rnd())}" transform="rotate(${a} ${x} ${y})" fill="${gold}" opacity="${0.35 + rnd() * 0.45}"/>`; }).join("");
    png(`${name}-tile.png`, 220, 220, flecks);
  } else {
    png(`${name}-tile.png`, 220, 220, `<g opacity="${dark ? 0.22 : 0.07}">${curl(60, 50, 0.6)}${curl(170, 160, 0.6, -1)}</g>`);
  }
}
chuPatterns("chuqi");

// ── 汉砖 · 画像砖纹样: lozenges, coin rings and the four-petal 柿蒂纹 of Han tomb bricks ──
{
  const { accent: ochre, muted: slate, ink } = PALETTES.hanzhuan.light;
  const lozenge = (x, y) => `<path d="M${x} ${y - 16} L${x + 26} ${y} L${x} ${y + 16} L${x - 26} ${y} Z" fill="none" stroke="${ochre}" stroke-width="1.6"/>
    <path d="M${x} ${y - 8} L${x + 13} ${y} L${x} ${y + 8} L${x - 13} ${y} Z" fill="none" stroke="${slate}" stroke-width="1.2"/>`;
  const coin = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${ochre}" stroke-width="1.6"/>
    <rect x="${x - r * 0.36}" y="${y - r * 0.36}" width="${r * 0.72}" height="${r * 0.72}" fill="none" stroke="${slate}" stroke-width="1.2"/>`;
  const shidi = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${[0, 90, 180, 270].map((a) => `<path transform="rotate(${a})" d="M0 -6 C10 -14 10 -30 0 -40 C-10 -30 -10 -14 0 -6 Z" fill="none" stroke="${ochre}" stroke-width="2.4"/>`).join("")}
    <circle r="6" fill="none" stroke="${slate}" stroke-width="2"/></g>`;
  png("hanzhuan-band.png", 600, 64,
    `<g opacity="0.6">
      <rect x="1" y="4" width="598" height="56" fill="none" stroke="${slate}" stroke-width="1"/>
      <rect x="5" y="8" width="590" height="48" fill="none" stroke="${ochre}" stroke-width="0.8"/>
      ${repeat(10, 60, (x) => lozenge(x + 30, 32))}
      ${repeat(9, 60, (x) => coin(x + 60, 32, 8))}
    </g>`);
  png("hanzhuan-divider.png", 300, 28,
    `<g opacity="0.7"><line x1="20" y1="14" x2="118" y2="14" stroke="${slate}" stroke-width="1"/>
     <line x1="182" y1="14" x2="280" y2="14" stroke="${slate}" stroke-width="1"/>
     ${coin(132, 14, 6)}${coin(168, 14, 6)}${shidi(150, 14, 0.3)}</g>`);
  png("hanzhuan-mark.png", 150, 150, `<g opacity="0.12">${shidi(80, 76, 1.5)}</g>`);
  // Page tile: the staggered courses of a brick wall.
  png("hanzhuan-tile.png", 160, 80,
    `<g opacity="0.08" fill="none" stroke="${ink}" stroke-width="1">
      <rect x="0.5" y="0.5" width="79" height="39"/><rect x="80.5" y="0.5" width="79" height="39"/>
      <rect x="-39.5" y="40.5" width="79" height="39"/><rect x="40.5" y="40.5" width="79" height="39"/><rect x="120.5" y="40.5" width="79" height="39"/>
    </g>`);
}
// ── 竹林 · 竹叶: bamboo sprigs in ink and indigo, for the 竹林七贤 ──
{
  const { accent: indigo, ink, gold: leafGreen } = PALETTES.zhulin.light;
  // One sprig: a jointed stem and a fan of slender leaves.
  const leaf = (x, y, ang, len = 34, c = indigo) => `<path transform="translate(${x} ${y}) rotate(${ang})" d="M0 0 C${len * 0.3} -4 ${len * 0.75} -3.5 ${len} 0 C${len * 0.75} 3.5 ${len * 0.3} 4 0 0 Z" fill="${c}"/>`;
  const sprig = (x, y, s = 1, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">
    <path d="M0 30 C2 10 4 -10 8 -30" stroke="${ink}" stroke-width="1.6" fill="none"/>
    <path d="M1.5 12 l3 -1 M5 -10 l3 -1" stroke="${ink}" stroke-width="1.2"/>
    ${leaf(4, -4, -40)}${leaf(4, -4, -10, 30, leafGreen)}${leaf(6, -18, -70, 28)}${leaf(2, 10, 20, 26, leafGreen)}${leaf(2, 10, -25, 24)}</g>`;
  png("zhulin-band.png", 600, 64,
    `<g opacity="0.7">
      <line x1="0" y1="6" x2="600" y2="6" stroke="${ink}" stroke-width="1.2"/>
      <line x1="0" y1="58" x2="600" y2="58" stroke="${indigo}" stroke-width="0.8"/>
      ${repeat(8, 75, (x, i) => sprig(x + 30, 33, 0.72, i % 2 ? -1 : 1))}
    </g>`);
  png("zhulin-divider.png", 300, 28,
    `<g opacity="0.75"><line x1="20" y1="14" x2="125" y2="14" stroke="${indigo}" stroke-width="1"/>
     <line x1="175" y1="14" x2="280" y2="14" stroke="${indigo}" stroke-width="1"/>
     ${leaf(150, 14, -160, 22)}${leaf(150, 14, -20, 22, leafGreen)}</g>`);
  png("zhulin-mark.png", 170, 150, `<g opacity="0.14">${sprig(95, 80, 1.9)}</g>`);
  png("zhulin-tile.png", 220, 220, `<g opacity="0.08">${sprig(55, 60, 0.8)}${sprig(165, 170, 0.8, -1)}</g>`);
}
// ── 敦煌 · 忍冬纹: the wavy honeysuckle scroll of Northern Dynasties murals ──
{
  const { accent: green, gold: blue, seal: red, ink } = PALETTES.dunhuang.light;
  // A three-lobed half-palmette leaf, curling off the stem.
  const leaf = (x, y, flip, c) => `<g transform="translate(${x} ${y}) scale(1 ${flip})">
    <path d="M0 0 C4 -10 14 -16 22 -14 C16 -11 12 -7 11 -2 C15 -9 22 -10 27 -6 C21 -5 16 -1 14 4 C17 0 22 1 24 5 C16 6 6 5 0 0 Z" fill="${c}"/></g>`;
  const scroll = (w, y, amp, step, scale = 1) => {
    let d = `M0 ${y}`;
    for (let x = 0; x < w; x += step) d += ` Q${x + step / 4} ${y - amp} ${x + step / 2} ${y} T${x + step} ${y}`;
    let leaves = "";
    for (let x = 0, i = 0; x < w; x += step / 2, i++) {
      const up = i % 2 === 0;
      leaves += `<g transform="translate(${x + step / 4} ${y + (up ? -amp / 2 : amp / 2)}) scale(${scale})">${leaf(0, 0, up ? -1 : 1, i % 4 < 2 ? green : blue)}</g>`;
      leaves += `<circle cx="${x + step / 2}" cy="${y}" r="${2 * scale}" fill="${red}"/>`;
    }
    return `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${1.4 * scale}" stroke-linecap="round"/>${leaves}`;
  };
  png("dunhuang-band.png", 600, 64,
    `<g opacity="0.8"><rect x="0" y="3" width="600" height="3" fill="${red}"/><rect x="0" y="58" width="600" height="3" fill="${red}"/>
     ${scroll(600, 32, 22, 80, 0.9)}</g>`);
  png("dunhuang-divider.png", 300, 28, `<g opacity="0.85">${scroll(300, 14, 10, 60, 0.45)}</g>`.replace(/^/, "") );
  png("dunhuang-mark.png", 180, 140, `<g opacity="0.15" transform="translate(30 20) scale(2.2)">${leaf(0, 20, -1, green)}${leaf(14, 30, 1, blue)}</g>`);
  // The page behind the card is dark earth red, so the tile is drawn in pale paper colour.
  const pale = (svg) => svg.replaceAll(green, "#F8F2E7").replaceAll(blue, "#F8F2E7").replaceAll(red, "#F8F2E7").replaceAll(ink, "#F8F2E7");
  png("dunhuang-tile.png", 220, 220, `<g opacity="0.12">${pale(scroll(220, 55, 18, 110, 0.7) + scroll(220, 165, 18, 110, 0.7))}</g>`);
}
// ── 唐三彩 · 宝相花与联珠纹: the round Tang rosette and the pearl roundels of Silk Road brocade ──
{
  const { accent: amber, gold: green, ink } = PALETTES.sancai.light;
  const cream = "#F3E3BF";
  // A rosette: eight pointed outer petals, eight round inner petals, a ringed centre.
  const rosette = (x, y, r, c1 = amber, c2 = green) => {
    let out = "";
    for (let i = 0; i < 8; i++) out += `<path transform="translate(${x} ${y}) rotate(${i * 45})" d="M0 ${-r * 0.35} C${r * 0.28} ${-r * 0.55} ${r * 0.22} ${-r * 0.9} 0 ${-r} C${-r * 0.22} ${-r * 0.9} ${-r * 0.28} ${-r * 0.55} 0 ${-r * 0.35} Z" fill="${c1}"/>`;
    for (let i = 0; i < 8; i++) out += `<circle transform="translate(${x} ${y}) rotate(${i * 45 + 22.5})" cx="0" cy="${-r * 0.42}" r="${r * 0.17}" fill="${c2}"/>`;
    return out + `<circle cx="${x}" cy="${y}" r="${r * 0.22}" fill="${cream}" stroke="${ink}" stroke-width="${r * 0.05}"/><circle cx="${x}" cy="${y}" r="${r * 0.09}" fill="${amber}"/>`;
  };
  // A pearl roundel: a ring of small beads.
  const pearls = (x, y, r, n = 14, c = amber) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return `<circle cx="${(x + r * Math.cos(a)).toFixed(1)}" cy="${(y + r * Math.sin(a)).toFixed(1)}" r="${r * 0.11}" fill="${c}"/>`; }).join("");
  png("sancai-band.png", 600, 64,
    `<g opacity="0.85"><rect x="0" y="2" width="600" height="4" fill="${green}"/><rect x="0" y="58" width="600" height="4" fill="${green}"/>
     ${repeat(5, 120, (x) => rosette(x + 60, 32, 22))}
     ${repeat(6, 120, (x) => pearls(x, 32, 13) + `<circle cx="${x}" cy="32" r="5" fill="${green}"/>`)}</g>`);
  png("sancai-divider.png", 300, 28,
    `<g opacity="0.85"><line x1="20" y1="14" x2="128" y2="14" stroke="${amber}" stroke-width="1"/><line x1="172" y1="14" x2="280" y2="14" stroke="${amber}" stroke-width="1"/>
     ${rosette(150, 14, 12)}</g>`);
  png("sancai-mark.png", 170, 150, `<g opacity="0.15">${rosette(95, 80, 62)}</g>`);
  png("sancai-tile.png", 220, 220, `<g opacity="0.13">${rosette(55, 55, 24, cream, cream)}${pearls(165, 165, 22, 16, cream)}</g>`);
}
// ── 青莲 · 明月: blue lotus and the moon, for 李白 ──
{
  const { accent: blue, gold, ink } = PALETTES.qinglian.light;
  const pale = "#F4F1E6";
  // A lotus seen from the side: five pointed petals fanning up from a base.
  const lotus = (x, y, s = 1, c = blue) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${[-60, -30, 0, 30, 60].map((a, i) => `<path transform="rotate(${a})" d="M0 0 C${7} -8 ${7} -20 0 -28 C${-7} -20 ${-7} -8 0 0 Z" fill="${c}" opacity="${i === 2 ? 1 : 0.75}"/>`).join("")}
    <path d="M-18 2 Q0 8 18 2" stroke="${c}" stroke-width="2" fill="none"/></g>`;
  const moon = (x, y, r, c = gold) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.2}" r="${r * 0.18}" fill="#FFFFFF" opacity="0.25"/>`;
  const waves = (w, y, c, amp = 4, step = 24) => { let d = `M0 ${y}`; for (let x = 0; x < w; x += step) d += ` q${step / 4} ${-amp} ${step / 2} 0 t${step / 2} 0`; return `<path d="${d}" stroke="${c}" stroke-width="1.4" fill="none"/>`; };
  png("qinglian-band.png", 600, 64,
    `<g opacity="0.85">${waves(600, 52, blue)}${waves(600, 58, blue, 3, 18)}
     ${repeat(5, 120, (x) => lotus(x + 60, 46, 0.95))}
     ${repeat(5, 120, (x) => moon(x + 120, 22, 9))}</g>`);
  png("qinglian-divider.png", 300, 28,
    `<g opacity="0.85"><line x1="20" y1="14" x2="132" y2="14" stroke="${blue}" stroke-width="1"/><line x1="168" y1="14" x2="280" y2="14" stroke="${blue}" stroke-width="1"/>${moon(150, 14, 7)}</g>`);
  png("qinglian-mark.png", 170, 150, `<g opacity="0.15">${moon(120, 40, 22)}${lotus(80, 125, 2.6)}</g>`);
  png("qinglian-tile.png", 220, 220, `<g opacity="0.14">${moon(55, 55, 6, pale)}${lotus(165, 175, 0.7, pale)}<circle cx="150" cy="60" r="1.5" fill="${pale}"/><circle cx="30" cy="160" r="1.2" fill="${pale}"/><circle cx="100" cy="120" r="1" fill="${pale}"/></g>`);
}
console.log("patterns written");
