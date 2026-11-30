// Builds the animated SVGs for the GitHub profile README, in light and dark.
// Run: node scripts/build.mjs  (writes assets/*.svg)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "assets");
mkdirSync(out, { recursive: true });

// Same colors as cesaramaro.co (src/lib/palette.ts, src/data/eras.ts, globals.css).
const themes = {
  light: { bg: "#F7F6FB", surface: "#FFFFFF", sunk: "#EFEDF6", fg: "#15131F", muted: "#5B5770", line: "#E2DFEC", catEdge: "none" },
  dark: { bg: "#0F0E15", surface: "#17151F", sunk: "#1F1C2A", fg: "#F2F0FA", muted: "#A9A4BF", line: "#2A2738", catEdge: "#4A4658" },
};
const eras = {
  light: ["#2E9E8A", "#C9971F", "#8E4FC0", "#C8102E", "#4A9BD9", "#2E2C33", "#E06AA6", "#85858C", "#A8622F", "#34478F", "#9A9286", "#E8742A"],
  dark: ["#2E9E8A", "#C9971F", "#8E4FC0", "#E5484D", "#4A9BD9", "#CFCFD6", "#E06AA6", "#85858C", "#A8622F", "#8597E0", "#9A9286", "#E8742A"],
};
const cat = { fur: "#1D1B22", cream: "#F7F5F2", eye: "#D6A740", pupil: "#141217", ear: "#6B4A55", blush: "#E06AA6", nose: "#6B4A55" };
const online = "#35C26B";

const font = readFileSync(join(here, "bricolage.woff")).toString("base64");
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const head = (w, h, title, css, display = true) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<style>
${display ? `@font-face { font-family: Bricolage; src: url(data:font/woff;base64,${font}) format("woff"); font-weight: 800; }` : ""}
.display { font-family: Bricolage, ${SANS}; font-weight: 800; }
.mono { font-family: ${MONO}; }
.sans { font-family: ${SANS}; }
.fb { transform-box: fill-box; }
${css}
@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
</style>`;

/** Thunder, sitting up: a tuxedo cat with a white bib, chin and socks, and amber eyes. Local box is about 150 x 182. */
const thunder = (t) => {
  const dark = t.catEdge !== "none";
  const edge = dark ? ` stroke="${t.catEdge}" stroke-width="1.5" stroke-linejoin="round"` : "";
  // Lines between legs, haunch and body, so the shapes read on black fur.
  const fold = ` stroke="${dark ? t.catEdge : "#3A3742"}" stroke-width="1.3" stroke-linejoin="round"`;
  const tail = "M90 173 C 120 180, 142 164, 136 132";
  return `
<g transform="translate(64 178) scale(1.06 .8) translate(-64 -178)">
<g class="tail fb">
${dark ? `<path d="${tail}" fill="none" stroke="${t.catEdge}" stroke-width="13" stroke-linecap="round"/>` : ""}
<path d="${tail}" fill="none" stroke="${cat.fur}" stroke-width="10" stroke-linecap="round"/>
</g>
<path d="M48 70 C 41 96, 36 128, 37 154 C 38 172, 49 178, 64 178 C 80 178, 93 172, 93 154 C 93 128, 88 96, 80 70 Z" fill="${cat.fur}"${edge}/>
<ellipse cx="87" cy="160" rx="11" ry="16" fill="${cat.fur}"${fold}/>
<path d="M49 112 C 48 140, 48 160, 49 175 L 79 175 C 80 160, 80 140, 79 112 Z" fill="${cat.fur}"/>
<path d="M49 120 C 48 140, 48 160, 49 175 M79 120 C 80 140, 80 160, 79 175 M64 128 L64 175" fill="none"${fold}/>
<path d="M49 76 C 47 100, 53 122, 64 134 C 75 122, 81 100, 79 76 C 71 84, 57 84, 49 76 Z" fill="${cat.cream}"/>
<path d="M48.5 166 C 50 162, 61 162, 62.5 166 L 63 171 C 63 177, 48 177, 48 171 Z" fill="${cat.cream}"/>
<path d="M65.5 166 C 67 162, 78 162, 79.5 166 L 80 171 C 80 177, 65 177, 65 171 Z" fill="${cat.cream}"/>
</g>
<g transform="translate(0 20)">
<g${edge}>
  <path d="M35 42 L28 -2 L60 22 Z" fill="${cat.fur}"/>
  <path d="M93 42 L100 -2 L68 22 Z" fill="${cat.fur}"/>
  <path d="M64 20 C 86 20, 97 34, 97 50 C 97 66, 83 78, 64 78 C 45 78, 31 66, 31 50 C 31 34, 42 20, 64 20 Z" fill="${cat.fur}"/>
</g>
<path d="M37 32 L33 7 L52 22 Z" fill="${cat.ear}"/>
<path d="M91 32 L95 7 L76 22 Z" fill="${cat.ear}"/>
<ellipse cx="40" cy="61" rx="6" ry="3.5" fill="${cat.blush}" opacity=".35"/>
<ellipse cx="88" cy="61" rx="6" ry="3.5" fill="${cat.blush}" opacity=".35"/>
<g class="eyes fb">
  <ellipse cx="51" cy="47" rx="7.5" ry="8" fill="${cat.eye}"/><ellipse cx="51" cy="47.5" rx="3.8" ry="5.8" fill="${cat.pupil}"/><circle cx="53.4" cy="44" r="2" fill="#fff"/>
  <ellipse cx="77" cy="47" rx="7.5" ry="8" fill="${cat.eye}"/><ellipse cx="77" cy="47.5" rx="3.8" ry="5.8" fill="${cat.pupil}"/><circle cx="79.4" cy="44" r="2" fill="#fff"/>
</g>
<path d="M60 59 L68 59 L64 63.5 Z" fill="${cat.nose}"/>
<g stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".85" fill="none">
  <path d="M44 63 C 30 59, 18 59, 5 62"/><path d="M44 66 C 30 66, 18 68, 7 72"/>
  <path d="M84 63 C 98 59, 110 59, 123 62"/><path d="M84 66 C 98 66, 110 68, 121 72"/>
</g>
<path class="heart h1 fb" d="M0 3 C0 -1 6 -1 6 3 C6 -1 12 -1 12 3 C12 7 6 10 6 12 C6 10 0 7 0 3Z" transform="translate(106 10)" fill="${cat.blush}"/>
<path class="heart h2 fb" d="M0 3 C0 -1 6 -1 6 3 C6 -1 12 -1 12 3 C12 7 6 10 6 12 C6 10 0 7 0 3Z" transform="translate(120 26) scale(.75)" fill="${eras.light[2]}"/></g>`;
};

const banner = (name) => {
  const t = themes[name];
  const e = eras[name];
  const W = 960;
  const H = 300;
  const seg = W / e.length;
  const lines = ["mrrp! I’m Thunder.", "welcome in! *tail swish*", "psst… cesaramaro.co"];
  const cycle = lines.length * 3.2;
  const periodKeys = e.map((c, i) => `${((i / e.length) * 100).toFixed(2)}% { fill: ${c}; }`).join(" ");
  const css = `
.stripe rect { animation: wave 3.6s ease-in-out infinite; transform-origin: top; }
@keyframes wave { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(1.9); } }
.period { animation: eras 12s steps(1) infinite; }
@keyframes eras { ${periodKeys} 100% { fill: ${e[0]}; } }
.pulse { animation: pulse 2s ease-out infinite; transform-origin: center; }
@keyframes pulse { 0% { transform: scale(1); opacity: .45; } 100% { transform: scale(2.6); opacity: 0; } }
.tail { animation: swish 2.4s ease-in-out infinite; transform-origin: 0% 100%; }
@keyframes swish { 0%, 100% { transform: rotate(-8deg); } 50% { transform: rotate(14deg); } }
.eyes { animation: blink 4.5s infinite; transform-origin: center; }
@keyframes blink { 0%, 90%, 100% { transform: scaleY(1); } 93% { transform: scaleY(.08); } 96% { transform: scaleY(1); } }
.cat { animation: breathe 3s ease-in-out infinite; transform-origin: 50% 100%; }
@keyframes breathe { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.012, .985); } }
.heart { opacity: 0; animation: float 4.5s ease-out infinite; }
.h2 { animation-delay: 1.4s; }
@keyframes float { 0% { opacity: 0; translate: 0 8px; } 15% { opacity: .95; } 70% { opacity: 0; translate: 6px -26px; } 100% { opacity: 0; } }
.say { opacity: 0; animation: say ${cycle}s infinite; }
${lines.map((_, i) => `.say${i} { animation-delay: ${(i * 3.2).toFixed(1)}s; }`).join("\n")}
@keyframes say { 0% { opacity: 0; translate: 0 4px; } 3%, 30% { opacity: 1; translate: 0 0; } 33.3%, 100% { opacity: 0; } }
.bubble { animation: bob 3.2s ease-in-out infinite; }
@keyframes bob { 0%, 100% { translate: 0 0; } 50% { translate: 0 -3px; } }`;

  return `${head(W, H, "Hi, I’m César. Software Engineer II at CoStar Group. Thunder the cat says hi.", css)}
<defs><clipPath id="card"><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="22"/></clipPath></defs>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="22" fill="${t.bg}" stroke="${t.line}" stroke-width="1.5"/>
<g clip-path="url(#card)" class="stripe">
${e.map((c, i) => `<rect class="fb" x="${(i * seg).toFixed(2)}" y="0" width="${(seg + 0.5).toFixed(2)}" height="10" fill="${c}" style="animation-delay:${(i * 0.12).toFixed(2)}s"/>`).join("\n")}
</g>
<g transform="translate(58 92)">
  <circle class="pulse fb" cx="5" cy="-5" r="5" fill="${online}"/>
  <circle cx="5" cy="-5" r="5" fill="${online}"/>
  <text x="20" y="0" class="mono" font-size="14.5" font-weight="500" fill="${t.muted}" letter-spacing=".4">software engineer II @ costar group</text>
</g>
<text x="52" y="188" class="display" font-size="88" letter-spacing="-1.6" fill="${t.fg}">hi, I’m césar<tspan class="period" fill="${e[3]}">.</tspan></text>
<text x="58" y="234" class="sans" font-size="19" fill="${t.muted}">full-stack software engineer who sweats the small details. Thunder handles QA.</text>
<text x="58" y="268" class="mono" font-size="13" fill="${t.muted}" opacity=".8">en · es  ✦  cesaramaro.co</text>
<g transform="translate(0 16)"><g class="bubble">
  <path d="M700 46 h220 a14 14 0 0 1 14 14 v20 a14 14 0 0 1 -14 14 h-58 l-12 12 l-4 -12 h-146 a14 14 0 0 1 -14 -14 v-20 a14 14 0 0 1 14 -14 z" fill="${t.fg}"/>
  ${lines.map((l, i) => `<text class="say say${i} sans" x="810" y="75.5" text-anchor="middle" font-size="15" font-weight="650" fill="${t.bg}">${esc(l)}</text>`).join("\n  ")}
</g></g>
<g transform="translate(790 112)"><g class="cat fb">${thunder(t)}</g></g>
</svg>
`;
};

const sheet = (name) => {
  const t = themes[name];
  const e = eras[name];
  const W = 960;
  const facts = [
    ["class", "Software Engineer II"],
    ["guild", "CoStar Group"],
    ["academy", "UPR Mayagüez"],
    ["speaks", "English, Español"],
    ["party", "Thunder, my daughter (she’s a cat)"],
  ];
  const stats = [
    ["curiosity", 0.92, e[0]],
    ["debugging", 0.86, e[4]],
    ["pixel-pushing", 0.8, e[6]],
    ["side quests", 0.74, e[1]],
    ["cat pets given", 1, "url(#rainbow)"],
  ];
  const tools = ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Figma", "Flutter", "ASP.NET", "SQL Server", "Git", "Vercel"];

  // Lay the inventory chips out in rows (monospace, so widths are predictable).
  const CH = 7.85;
  const chipX0 = 48;
  const maxX = W - 48;
  let x = chipX0;
  let row = 0;
  const chips = tools.map((tool, i) => {
    const w = Math.round(tool.length * CH + 30);
    if (x + w > maxX) {
      x = chipX0;
      row += 1;
    }
    const c = { tool, x, row, w, color: e[i % e.length] };
    x += w + 10;
    return c;
  });
  const chipY0 = 302;
  const H = chipY0 + (row + 1) * 44 + 26;

  const css = `
.bar { animation: fill 1.6s cubic-bezier(.2,.8,.2,1) both; transform-origin: left; }
@keyframes fill { from { transform: scaleX(0); } }
.chip { animation: pop .5s cubic-bezier(.3,1.6,.5,1) both; transform-origin: center; }
@keyframes pop { from { transform: scale(.4); opacity: 0; } }
.max { animation: max 1.2s ease-in-out infinite alternate; }
@keyframes max { to { opacity: .55; } }
.cursor { animation: cur 1s steps(1) infinite; }
@keyframes cur { 50% { opacity: 0; } }`;

  return `${head(W, H, "Character sheet: César, Software Engineer II at CoStar Group. Stats and toolkit.", css, false)}
<defs>
  <linearGradient id="rainbow" x1="0" x2="1">${e.map((c, i) => `<stop offset="${(i / (e.length - 1)).toFixed(3)}" stop-color="${c}"/>`).join("")}</linearGradient>
</defs>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="22" fill="${t.surface}" stroke="${t.line}" stroke-width="1.5"/>
<text x="48" y="52" class="mono" font-size="12.5" font-weight="600" letter-spacing="1.6" fill="${t.muted}">PLAYER 1 · CHARACTER SHEET<tspan class="cursor" fill="${e[3]}"> ▌</tspan></text>
<text x="${W - 48}" y="52" text-anchor="end" class="mono" font-size="12.5" font-weight="600" letter-spacing="1.6" fill="${t.muted}">HP <tspan fill="${e[6]}">♥♥♥♥♥</tspan></text>
<line x1="48" x2="${W - 48}" y1="70" y2="70" stroke="${t.line}" stroke-width="1.5" stroke-dasharray="4 6"/>
${facts
  .map(
    ([k, v], i) => `<text x="48" y="${110 + i * 32}" class="mono" font-size="12" font-weight="600" letter-spacing="1.4" fill="${t.muted}">${k.toUpperCase()}</text>
<text x="150" y="${110 + i * 32}" class="sans" font-size="16.5" font-weight="600" fill="${t.fg}">${esc(v)}</text>`,
  )
  .join("\n")}
${stats
  .map(([k, v, c], i) => {
    const y = 96 + i * 32;
    const bx = 640;
    const bw = 220;
    const label = v === 1 ? "MAX" : String(Math.round(v * 100));
    return `<text x="500" y="${y + 14}" class="mono" font-size="12.5" font-weight="500" fill="${t.muted}">${k}</text>
<rect x="${bx}" y="${y + 3}" width="${bw}" height="12" rx="6" fill="${t.sunk}"/>
<rect class="bar fb" x="${bx}" y="${y + 3}" width="${(bw * v).toFixed(1)}" height="12" rx="6" fill="${c}" style="animation-delay:${(0.2 + i * 0.15).toFixed(2)}s"/>
<text x="${W - 48}" y="${y + 14}" text-anchor="end" class="mono${v === 1 ? " max" : ""}" font-size="12.5" font-weight="700" fill="${v === 1 ? e[3] : t.fg}">${label}</text>`;
  })
  .join("\n")}
<text x="48" y="${chipY0 - 18}" class="mono" font-size="12.5" font-weight="600" letter-spacing="1.6" fill="${t.muted}">INVENTORY</text>
${chips
  .map((c, i) => {
    const y = chipY0 + c.row * 44;
    return `<g class="chip fb" style="animation-delay:${(0.6 + i * 0.07).toFixed(2)}s">
  <rect x="${c.x}" y="${y}" width="${c.w}" height="32" rx="9" fill="${t.bg}" stroke="${t.line}" stroke-width="1.5"/>
  <circle cx="${c.x + 13}" cy="${y + 16}" r="3.5" fill="${c.color}"/>
  <text x="${c.x + 22}" y="${y + 20.5}" class="mono" font-size="13" font-weight="500" fill="${t.fg}">${esc(c.tool)}</text>
</g>`;
  })
  .join("\n")}
</svg>
`;
};

/** A link pill: icon + label, so the two always line up (inline images in GitHub
 *  markdown don't align reliably with text). Monospace, so the width is predictable. */
const icon = (file) =>
  readFileSync(join(here, "..", "assets", "icons", file), "utf8")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<svg[^>]*viewBox="([^"]+)"[^>]*>/, (_, vb) => `<svg viewBox="${vb}" x="14" y="9" width="18" height="18">`);
const pills = [
  { id: "site", file: "site.svg", label: "cesaramaro.co" },
  { id: "linkedin", file: "linkedin.svg", label: "LinkedIn" },
  { id: "email", file: "cat-mail.svg", label: "contact@cesaramaro.co" },
];
const pill = (p, name) => {
  const t = themes[name];
  const w = Math.round(44 + p.label.length * 8.15 + 12);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="36" viewBox="0 0 ${w} 36" role="img" aria-label="${esc(p.label)}">
<rect x=".75" y=".75" width="${w - 1.5}" height="34.5" rx="17.25" fill="${t.surface}" stroke="${t.line}" stroke-width="1.5"/>
${icon(p.file)}
<text x="42" y="22.5" font-family="${MONO}" font-size="13.5" font-weight="600" fill="${t.fg}">${esc(p.label)}</text>
</svg>
`;
};

for (const name of ["light", "dark"]) {
  writeFileSync(join(out, `hello-${name}.svg`), banner(name));
  writeFileSync(join(out, `sheet-${name}.svg`), sheet(name));
  for (const p of pills) writeFileSync(join(out, `link-${p.id}-${name}.svg`), pill(p, name));
}
console.log("wrote", out);
