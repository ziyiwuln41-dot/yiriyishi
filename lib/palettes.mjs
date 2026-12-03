// Colour schemes. Each week's content names one ("palette": "chuqi");
// the emails, the archive page for that day, and the website (during that week) all use it.
// "accent" is the colour of section titles, links and the left rule on examples.

export const PALETTES = {
  // 竹青 · bamboo light (Week 1, 诗经)
  zhuqing: {
    light: {
      page: "#EEF1E8", paper: "#FBFCF7", ink: "#273026", muted: "#6E776A",
      accent: "#4F7448", soft: "#E2EBDB", line: "#D9DFCF", seal: "#A8432F",
      wash: "rgba(150, 178, 138, 0.28)",
    },
    dark: {
      page: "#161A15", paper: "#1D221C", ink: "#E3E8DC", muted: "#98A193", accent: "#8DB583",
      soft: "#263124", line: "#343C31", seal: "#D9765F", wash: "rgba(110, 150, 100, 0.16)",
    },
  },
  // 楚漆 · 朱金漆: ivory paper on deep lacquer, ruby red with gold clouds (楚辞 week)
  chuqi: {
    light: { page: "#2B1517", paper: "#FBF7EF", ink: "#241517", muted: "#7B6566", accent: "#9B1B30", soft: "#F5E6E3", line: "#E6D6CC", seal: "#9B1B30", gold: "#B38A3F", wash: "rgba(179, 138, 63, 0.10)" },
    dark: { page: "#140A0B", paper: "#1F1314", ink: "#F1E7DF", muted: "#B39C9A", accent: "#E0697A", soft: "#2E1B1D", line: "#3D2729", seal: "#E0697A", gold: "#D2AE62", wash: "rgba(210, 174, 98, 0.10)" },
  },
  // 汉砖 · Han tomb bricks: ochre and slate (汉 week)
  hanzhuan: {
    light: {
      page: "#E7DED2", paper: "#F5EFE7", ink: "#2A2522", muted: "#646A6E",
      accent: "#8A5536", soft: "#ECE2D6", line: "#DBCFC0", seal: "#A33A2A",
      wash: "rgba(138, 85, 54, 0.12)",
    },
    dark: {
      page: "#161412", paper: "#1F1C19", ink: "#ECE5DC", muted: "#A3A7AA", accent: "#D19A73",
      soft: "#2B2520", line: "#38322C", seal: "#DD7C66", wash: "rgba(190, 130, 90, 0.14)",
    },
  },
  // 竹林 · 墨与靛青: ink, indigo and pale stone, for the 魏晋 week (竹林七贤)
  zhulin: {
    light: { page: "#D9DCDF", paper: "#F7F6F2", ink: "#1E2226", muted: "#626A72", accent: "#2E4A6B", soft: "#E8ECEF", line: "#D5DADF", seal: "#A23B2C", gold: "#6E8B6A", wash: "rgba(46, 74, 107, 0.10)" },
    dark: { page: "#101317", paper: "#191D22", ink: "#E6E9EC", muted: "#9AA3AC", accent: "#8FB0D6", soft: "#222932", line: "#2E3640", seal: "#E07A66", gold: "#9DBA98", wash: "rgba(143, 176, 214, 0.10)" },
  },
  // 敦煌 · 壁画色: earth red, malachite and lapis from the Northern Dynasties cave murals (南北朝 week)
  dunhuang: {
    light: { page: "#7A3B2E", paper: "#F8F2E7", ink: "#2B1E1A", muted: "#7A6656", accent: "#2E6B5E", soft: "#EAF0EA", line: "#E3D7C5", seal: "#A5432F", gold: "#2F4C7A", wash: "rgba(46, 107, 94, 0.10)" },
    dark: { page: "#2A1511", paper: "#1E1916", ink: "#F0E7DA", muted: "#B2A08F", accent: "#7FC2B0", soft: "#22302C", line: "#3A2F28", seal: "#E07A62", gold: "#8FA9D6", wash: "rgba(127, 194, 176, 0.10)" },
  },
  // 唐三彩 · 釉色: amber, green and cream glazes of Tang pottery (first 唐 week)
  sancai: {
    light: { page: "#5A3816", paper: "#FCF7EC", ink: "#2A2015", muted: "#7A6A55", accent: "#A65E1C", soft: "#F7EBD3", line: "#E8D9BC", seal: "#A3342A", gold: "#4E7A3A", wash: "rgba(166, 94, 28, 0.10)" },
    dark: { page: "#24170A", paper: "#1F1A13", ink: "#F2E9D8", muted: "#B5A58C", accent: "#E09A55", soft: "#2E2416", line: "#3E3322", seal: "#E07A62", gold: "#9CC48A", wash: "rgba(224, 154, 85, 0.10)" },
  },
  // 青莲 · 月色: night blue, lotus blue and moon gold (李白 week; 李白 called himself 青莲居士)
  qinglian: {
    light: { page: "#1B2238", paper: "#FAF9F5", ink: "#1E2230", muted: "#646B80", accent: "#3A5A9A", soft: "#EDF0F7", line: "#DCE0EA", seal: "#A8352C", gold: "#C9A24A", wash: "rgba(58, 90, 154, 0.10)" },
    dark: { page: "#0D1120", paper: "#171B28", ink: "#E9EBF2", muted: "#A0A6B8", accent: "#93AEE6", soft: "#212838", line: "#2D3446", seal: "#E07A66", gold: "#E2C47A", wash: "rgba(147, 174, 230, 0.10)" },
  },
};

// Decorative patterns drawn by scripts/make-patterns.mjs, and a line telling
// readers what the pattern is, shown at the foot of each email.
export const MOTIFS = {
  chuqi: { note: "本周纹样：云气纹。战国楚墓出土的漆器上，常用朱、黑、金三色画出这种流动的云，楚人相信那是神灵往来的路。" },
  zhulin: { note: "本周纹样：竹叶。魏晋之际，嵇康、阮籍等七位名士常在竹林下饮酒、弹琴、清谈，后人称他们为「竹林七贤」。" },
  dunhuang: { note: "本周纹样：忍冬纹。这种卷曲的藤蔓花纹随佛教从西域传入，在南北朝的敦煌壁画和石窟中随处可见。" },
  sancai: { note: "本周纹样：宝相花与联珠纹。宝相花是唐代最典型的花卉纹样，层层花瓣围成圆形；联珠纹随丝绸之路从西域传来，常见于唐代的织锦。" },
  qinglian: { note: "本周纹样：青莲与明月。李白自号「青莲居士」，一生写了许多关于月亮的诗。" },
  hanzhuan: { note: "本周纹样：菱形纹、钱纹与柿蒂纹，都是汉代画像砖和铜镜上最常见的装饰。" },
};

export const DEFAULT_PALETTE = "zhuqing";

export function palette(name) {
  return PALETTES[name] || PALETTES[DEFAULT_PALETTE];
}

// CSS custom properties for the website, light and dark.
export function paletteCss(name) {
  const p = palette(name);
  const vars = (o) => Object.entries(o).map(([k, v]) => `--${k === "accent" ? "bamboo" : k}:${v};`).join("");
  const key = PALETTES[name] ? name : DEFAULT_PALETTE;
  const img = (k) => (MOTIFS[key] ? `url(/patterns/${key}-${k}.png)` : "none");
  const art = `--tile:${img("tile")};--band:${img("band")};--mark:${img("mark")};--divider:${img("divider")};--seal-img:url(/seal/${key}.png);--gold:${p.light.gold || p.light.accent};--band-h:${MOTIFS[key] ? "64px" : "8px"};--band-bg:${MOTIFS[key] ? p.light.paper : p.light.accent};`;
  return `:root{${vars(p.light)}${art}}@media (prefers-color-scheme: dark){:root{${vars(p.dark)}color-scheme:dark;}}`;
}

export function motifNote(name) {
  return MOTIFS[name]?.note || "";
}
