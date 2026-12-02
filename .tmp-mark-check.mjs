import sharp from "sharp";
const ink = "#0C0D0A";
async function chip(svg, name) {
  const icon = await sharp(Buffer.from(svg)).resize(30, 30).png().toBuffer();
  const big = await sharp(icon).resize(240, 240, { kernel: "nearest" }).png().toBuffer();
  await sharp({ create: { width: 320, height: 300, channels: 4, background: ink } })
    .composite([{ input: big, left: 40, top: 30 }])
    .png()
    .toFile(`/tmp/opencode/icons/${name}.png`);
}
const base = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><clipPath id="t"><rect width="64" height="64" rx="14"/></clipPath></defs>`;
const tile = `<rect width="64" height="64" fill="#FFD400"/>`;
const cam = (s) => `<g transform="translate(32 32) scale(${s}) translate(-32 -32)"><path d="M8 15l7-10h26l7 10Z" fill="#0C0D0A"/><rect x="-12" y="14" width="88" height="58" rx="6" fill="#0C0D0A"/><circle cx="32" cy="42" r="16" fill="#FFD400"/><circle cx="32" cy="42" r="8" fill="#0C0D0A"/></g>`;
const clip = (inner) => `${base}<g clip-path="url(#t)">${inner}</g></svg>`;
await chip(clip(tile + cam(0.9)), "mark-onink-90");
await chip(clip(tile + cam(0.8)), "mark-onink-80");
await chip(clip(tile + cam(0.72)), "mark-onink-72");
await chip(clip(tile + cam(0.66)), "mark-onink-66");
