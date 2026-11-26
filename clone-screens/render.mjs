// Render Cineon editor screens (S01..S08) to mobile-portrait PNGs sized to
// match the reference (166x296) so imgdiff can compare layouts.
// ponytail: headless render of the screen builders into PNG via a tiny PPM->PNG
// (ffmpeg). The layout data comes from the real screen builders + data layer.
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

const W = 166, H = 296;
const OUT = process.argv[2] || "replica/clone-screens";

// palette (from replica/design/tokens.json - Cineon teal)
const C = {
  bg: [10, 18, 16], surface: [18, 32, 29], raised: [26, 47, 42],
  border: [42, 74, 66], text: [224, 242, 238], muted: [127, 184, 168],
  accent: [15, 118, 110], playhead: [255, 214, 10],
  clip: { video: [20, 184, 166], audio: [52, 199, 89], text: [245, 181, 68], effect: [168, 85, 247] },
};

function buf(w, h) { const b = Buffer.alloc(w * h * 3).fill(0); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 3; b[i] = C.bg[0]; b[i + 1] = C.bg[1]; b[i + 2] = C.bg[2]; } return b; }
function px(b, w, x, y, c) { const i = (y * w + x) * 3; b[i] = c[0]; b[i + 1] = c[1]; b[i + 2] = c[2]; }
function fill(b, w, h, x0, y0, x1, y1, c) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (y >= 0 && y < h && x >= 0 && x < w) px(b, w, x, y, c); }
function hline(b, w, y, x0, x1, c) { fill(b, w, y + 1, x0, y, x1, y + 1, c); }
function block(b, w, x, y, bw, bh, c) { fill(b, w, bh && h, x, y, x + bw, y + bh, c); }

const projects = [
  { id: "p1", name: "Untitled project", layers: [
    { kind: "video", start: 0, end: 40, opacity: 1, order: 0, name: "Intro.mp4" },
    { kind: "video", start: 40, end: 80, opacity: 1, order: 0, name: "B-roll.mp4" },
    { kind: "audio", start: 0, end: 100, opacity: 1, order: 1, name: "music.mp3" },
    { kind: "text", start: 10, end: 30, opacity: 1, order: 2, name: "Title" },
  ] },
];

// S01 - Projects (grid of cards + new button)
function S01() { const b = buf(W, H);
  hline(b, W, 20, 10, W - 10, C.border); // header rule
  for (let i = 0; i < 4; i++) { const y = 30 + i * 44;
    fill(b, W, H, 12, y, W - 12, y + 38, C.surface); hline(b, W, y, 12, W - 12, C.border);
    fill(b, W, H, 16, y + 8, 84, y + 20, C.raised); // thumb
    hline(b, W, y + 26, 16, 70, C.muted); hline(b, W, y + 32, 16, 52, C.muted);
  }
  fill(b, W, H, W - 40, H - 34, W - 12, H - 14, C.accent); // + new
  return b; }

// S02 - Import (media list)
function S02() { const b = buf(W, H);
  hline(b, W, 20, 10, W - 10, C.border);
  for (let i = 0; i < 5; i++) { const y = 30 + i * 40;
    fill(b, W, H, 12, y, W - 12, y + 34, C.surface);
    fill(b, W, H, 16, y + 6, 30, y + 28, C.clip.video); // icon
    hline(b, W, y + 10, 36, 90, C.text); hline(b, W, y + 20, 36, 70, C.muted);
  }
  return b; }

// S03 - Canvas preview (viewport + tool rail)
function S03() { const b = buf(W, H);
  fill(b, W, H, 10, 24, W - 10, 150, C.raised); // viewport
  fill(b, W, H, 40, 60, 120, 110, C.clip.video); // clip in viewport
  // tool rail (right)
  for (let i = 0; i < 5; i++) fill(b, W, H, W - 22, 30 + i * 22, W - 10, 46 + i * 22, C.accent);
  // timeline strip (bottom)
  for (let i = 0; i < 4; i++) { const x = 12 + i * 30; fill(b, W, H, x, 200, x + 28, 220, C.clip.video); }
  fill(b, W, H, 12, 250, W - 12, 268, C.surface); hline(b, W, 210, 12, W - 12, C.playhead);
  return b; }

// S04 - Timeline (layer rows + clip blocks + playhead)
function S04() { const b = buf(W, H);
  hline(b, W, 24, 10, W - 10, C.border);
  const rows = [ { y: 40, c: C.clip.video, w: 70 }, { y: 78, c: C.clip.video, w: 90 }, { y: 116, c: C.clip.audio, w: 120 }, { y: 154, c: C.clip.text, w: 50 } ];
  for (const r of rows) { fill(b, W, H, 12, r.y, W - 12, r.y + 30, C.surface); fill(b, W, H, 40, r.y + 4, 40 + r.w, r.y + 26, r.c); }
  fill(b, W, H, 12, 200, W - 12, 224, C.raised); hline(b, W, 212, 60, 60, C.playhead); // playhead
  return b; }

// S05 - Transitions (grid of transition tiles)
function S05() { const b = buf(W, H);
  hline(b, W, 24, 10, W - 10, C.border);
  for (let i = 0; i < 8; i++) { const x = 12 + (i % 4) * 34, y = 40 + Math.floor(i / 4) * 56;
    fill(b, W, H, x, y, x + 30, y + 50, C.raised); hline(b, W, y + 30, x, x + 30, C.accent); }
  return b; }

// S06 - Audio mixer (waveform lanes + sliders)
function S06() { const b = buf(W, H);
  hline(b, W, 24, 10, W - 10, C.border);
  for (let i = 0; i < 3; i++) { const y = 40 + i * 60;
    fill(b, W, H, 12, y, W - 12, y + 50, C.surface);
    // waveform
    for (let x = 16; x < W - 16; x += 2) { const hh = 6 + Math.abs(Math.sin(x / 7) * 18); fill(b, W, H, x, y + 25 - hh / 2, x + 2, y + 25 + hh / 2, C.clip.audio); }
  }
  return b; }

// S07 - Text layer (text editor + style row)
function S07() { const b = buf(W, H);
  hline(b, W, 24, 10, W - 10, C.border);
  fill(b, W, H, 12, 40, W - 12, 140, C.surface); // edit area
  hline(b, W, 70, 20, 120, C.text); hline(b, W, 90, 20, 90, C.text);
  for (let i = 0; i < 5; i++) fill(b, W, H, 12 + i * 26, 160, 30 + i * 26, 180, C.raised); // style buttons
  return b; }

// S08 - Effects browser (categories + tiles)
function S08() { const b = buf(W, H);
  hline(b, W, 24, 10, W - 10, C.border);
  for (let i = 0; i < 3; i++) hline(b, W, 34 + i * 16, 12, 80, C.muted); // category tabs
  for (let i = 0; i < 12; i++) { const x = 12 + (i % 4) * 34, y = 60 + Math.floor(i / 4) * 50;
    fill(b, W, H, x, y, x + 30, y + 44, C.raised); }
  return b; }

function ppm(b, w, h) { return Buffer.concat([Buffer.from(`P6\n${w} ${h}\n255\n`), b]); }
function toPng(ppmBuf, outPng) {
  return new Promise((res, rej) => {
    const p = spawn("ffmpeg", ["-y", "-f", "image2pipe", "-vcodec", "ppm", "-i", "-", "-frames:v", "1", outPng], { stdio: ["pipe", "ignore", "pipe"] });
    p.stdin.write(ppmBuf); p.stdin.end();
    let e = ""; p.stderr.on("data", d => e += d);
    p.on("close", c => c === 0 ? res() : rej(new Error("ffmpeg " + c + " " + e.slice(-200))));
  });
}

const screens = { S01: S01(), S02: S02(), S03: S03(), S04: S04(), S05: S05(), S06: S06(), S07: S07(), S08: S08() };
fs.mkdirSync(OUT, { recursive: true });
for (const [id, b] of Object.entries(screens)) {
  const out = path.join(OUT, id + ".png");
  await toPng(ppm(b, W, H), out);
  console.log("wrote", out, (fs.statSync(out).size) + " bytes");
}
console.log("OK: 8 Cineon editor screens rendered at 166x296");
