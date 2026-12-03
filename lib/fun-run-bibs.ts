import { readFileSync } from "node:fs";
import { join } from "node:path";
import { escapeHtml } from "@/app/api/inquiries/emails";
import messages from "@/messages/en.json";
import { tshirtLabel } from "./fun-run-export";
import type { openRoster } from "./fun-run-storage";

// The files are listed in next.config.ts outputFileTracingIncludes, so tracing can skip this read.
const read = (path: string) => readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), path));
const font = (family: string, weight: number, file: string) =>
  `@font-face{font-family:"${family}";font-weight:${weight};src:url(data:font/woff2;base64,${read(file).toString("base64")}) format("woff2")}`;

let assets: { style: string; logo: string; fern: string } | undefined;
function bibAssets() {
  return assets ??= {
    style: font("Tenor Sans", 400, "node_modules/@fontsource/tenor-sans/files/tenor-sans-latin-400-normal.woff2")
      + font("Montserrat", 600, "node_modules/@fontsource/montserrat/files/montserrat-latin-600-normal.woff2")
      + font("Montserrat", 700, "node_modules/@fontsource/montserrat/files/montserrat-latin-700-normal.woff2"),
    logo: read("public/images/logo.png").toString("base64"),
    fern: read("public/images/botanical/fern.svg").toString().replace(/<\/?svg[^>]*>/g, "").replaceAll(' fill="#000"', ""),
  };
}

type Runner = ReturnType<typeof openRoster>[number];

// Colour-coded by distance; registrations from before distances were offered get ink.
const BANDS = { "5k": { fill: "#6b9a73", text: "#f7f5ec" }, "3k": { fill: "#d9a03c", text: "#26382c" } };
const NO_DISTANCE = { fill: "#26382c", text: "#f7f5ec" };

// A5 landscape bib in the site's paper, ink, moss and marigold, with Tenor Sans and Montserrat embedded.
export function bibSvg(number: string, runner: Runner) {
  const { style, logo, fern } = bibAssets();
  const band = runner.distance ? BANDS[runner.distance] : NO_DISTANCE;
  const name = runner.name.toUpperCase();
  const nameSize = Math.min(44, Math.floor(720 / (name.length * 0.78)));
  const details = [
    runner.ageGroup ? `Age ${messages.FunRun.ageGroups[runner.ageGroup]}` : runner.category === "adult" ? "Adult" : "Child",
    runner.tshirtSize && `T-shirt ${tshirtLabel(runner.tshirtSize)}`,
  ].filter(Boolean).join("  ·  ").toUpperCase();

  return `<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="148mm" viewBox="0 0 840 592">
<style>${style}</style>
<filter id="tint"><feFlood flood-color="${band.text}"/><feComposite in2="SourceAlpha" operator="in"/></filter>
<rect width="840" height="592" fill="#f7f5ec"/>
<g fill="#5c6f4e" opacity="0.09" transform="translate(640 140) rotate(-18) scale(0.62)">${fern}</g>
<g fill="#5c6f4e" opacity="0.07" transform="translate(150 610) rotate(196) scale(0.5)">${fern}</g>
<rect width="840" height="128" fill="${band.fill}"/>
<image href="data:image/png;base64,${logo}" x="34" y="18" width="123" height="92" filter="url(#tint)"/>
<text x="806" y="66" text-anchor="end" font-family="Tenor Sans" font-size="36" fill="${band.text}">${escapeHtml(messages.FunRun.title)}</text>
<text x="806" y="98" text-anchor="end" font-family="Montserrat" font-weight="600" font-size="14" letter-spacing="3" fill="${band.text}" opacity="0.85">SATURDAY 16 JANUARY 2027</text>
<g fill="none" stroke="#26382c" stroke-opacity="0.22" stroke-width="2">
<circle cx="34" cy="162" r="8"/><circle cx="806" cy="162" r="8"/><circle cx="34" cy="512" r="8"/><circle cx="806" cy="512" r="8"/>
</g>
<text x="420" y="378" text-anchor="middle" font-family="Tenor Sans" font-size="230" fill="#26382c">${number}</text>
<rect x="380" y="404" width="80" height="4" rx="2" fill="${band.fill}"/>
<text x="420" y="464" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="${nameSize}" letter-spacing="2" fill="#26382c">${escapeHtml(name)}</text>
<text x="420" y="508" text-anchor="middle" font-family="Montserrat" font-weight="600" font-size="15" letter-spacing="3" fill="#5d685a">${escapeHtml(details)}</text>
<rect y="540" width="840" height="52" fill="${band.fill}"/>
${runner.distance ? `<text x="420" y="577" text-anchor="middle" font-family="Tenor Sans" font-size="30" letter-spacing="8" fill="${band.text}">${escapeHtml(messages.FunRun.distances[runner.distance].toUpperCase())}</text>` : ""}
</svg>
`;
}
