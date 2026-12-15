// The kit's theme for a company, from its main colour: @memento/ui's theme.css reads three values,
// `--brand-hue` (the neutrals lean to it, the blues sit on it), `--brand-chroma` (how saturated the
// blues are against the kit's tuned values, 1 = as tuned) and `--brand-primary` (the light theme's
// exact primary). Every lightness in the kit is tuned for WCAG AA, so a brand changes hue and
// chroma; this works the three out and checks every colour the kit derives from them, in light and
// dark, against the kit's own theme.css (read from node_modules, so the checks follow the kit).
//
//   node scripts/brand-theme.mjs '#7C3AED'                 the theme for that colour, and its checks
//   node scripts/brand-theme.mjs 'oklch(0.54 0.25 294)' --write   …and write it to profil/tokens.json
//   node scripts/brand-theme.mjs --check                   check the theme in profil/tokens.json
//
// Exit 1 when a check fails. A primary too light for white text is darkened until it holds 4.5:1,
// and a hue whose dark-theme primary fails at the kit's lightness gets a lower chroma (the output
// says so): the brand's own colour may still be used where the brand manual wants it, as a logo or
// an illustration, never as the kit's primary.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
export const tokensPath = fileURLToPath(new URL("profil/tokens.json", root));

// ---- Colour: OKLCH ⇄ sRGB (Björn Ottosson's OKLab), WCAG contrast. ----

const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

/** OKLCH → linear sRGB, unclamped (a channel outside 0–1 is outside sRGB). */
function oklchToLinear ({ l, c, h }) {
    const a = c * Math.cos((h * Math.PI) / 180);
    const b = c * Math.sin((h * Math.PI) / 180);
    const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
    return [
        4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
        -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
        -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
    ];
}

const inGamut = (rgb) => rgb.every((v) => v >= -1e-4 && v <= 1 + 1e-4);

/** The colour a browser draws: out of sRGB, chroma is reduced at the same lightness and hue. */
export function toDisplayable (colour) {
    if (inGamut(oklchToLinear(colour))) return colour;
    let lo = 0;
    let hi = colour.c;
    for (let i = 0; i < 30; i++) {
        const mid = (lo + hi) / 2;
        if (inGamut(oklchToLinear({ ...colour, c: mid }))) lo = mid;
        else hi = mid;
    }
    return { ...colour, c: lo };
}

/** sRGB hex → OKLCH. */
function hexToOklch (hex) {
    const n = Number.parseInt(hex.slice(1), 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => toLinear(v / 255));
    const l_ = Math.cbrt(0.4122214708 * r + 0.5363015887 * g + 0.0514459929 * b);
    const m_ = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s_ = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
    const A = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
    const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
    const h = ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
    return { l: L, c: Math.hypot(A, B), h };
}

/** `#RRGGBB` or `oklch(L C H)` (L as 0–1 or a percentage). */
export function parseColour (text) {
    const value = text.trim();
    if (/^#[0-9a-f]{6}$/i.test(value)) return hexToOklch(value);
    const m = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*\)$/i.exec(value);
    if (m) return { l: Number(m[1]) / (m[2] ? 100 : 1), c: Number(m[3]), h: Number(m[4]) };
    throw new Error(`not a colour this reads: "${text}" (#RRGGBB or oklch(L C H))`);
}

export const formatOklch = ({ l, c, h }) => `oklch(${round(l, 4)} ${round(c, 4)} ${round(h, 2)})`;
const round = (n, d) => Math.round(n * 10 ** d) / 10 ** d;

/** WCAG 2 relative luminance of a displayable colour. */
function luminance (colour) {
    const [r, g, b] = oklchToLinear(toDisplayable(colour)).map((v) => toLinear(toGamma(Math.min(1, Math.max(0, v)))));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast (a, b) {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

// ---- The kit's theme. ----

/** The kit's theme.css, from the @memento/ui the repo installs. */
export function kitThemeCss () {
    const require = createRequire(new URL("package.json", root));
    return readFileSync(require.resolve("@memento/ui/theme.css"), "utf8");
}

/** The declarations of the first rule whose selector is exactly `selector`. */
function block (css, selector) {
    const start = css.indexOf(`${selector} {`);
    if (start === -1) throw new Error(`the kit's theme.css has no "${selector}" rule: update scripts/brand-theme.mjs`);
    const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
    return Object.fromEntries([...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
}

/** A kit token as a colour, for a brand: `var()`s and `calc(n * var(--brand-chroma))` resolved. */
function resolve (decls, name, brand) {
    let value = decls[name];
    if (value === undefined) throw new Error(`the kit's theme.css has no ${name}: update scripts/brand-theme.mjs`);
    for (let i = 0; i < 5 && value.includes("var("); i++) {
        value = value
            .replace(/var\(--brand-hue\)/g, String(brand.hue))
            .replace(/var\(--brand-chroma\)/g, String(brand.chroma))
            .replace(/var\(--brand-primary\)/g, brand.primary)
            .replace(/var\((--[\w-]+)\)/g, (_, ref) => decls[ref] ?? `var(${ref})`);
    }
    value = value.replace(/calc\(\s*([\d.]+)\s*\*\s*([\d.]+)\s*\)/g, (_, a, b) => String(Number(a) * Number(b)));
    return parseColour(value);
}

/**
 * What the kit draws with a brand's theme, pair by pair: text needs 4.5:1, a focus ring or a
 * status mark 3:1 (WCAG 1.4.3, 1.4.11).
 */
const PAIRS = [
    ["--primary-foreground", "--primary", 4.5, "text on a filled button"],
    ["--link", "--background", 4.5, "a link on the page"],
    ["--link", "--card", 4.5, "a link on a card"],
    ["--info-foreground", "--background", 4.5, "a status word, at work"],
    ["--muted-foreground", "--background", 4.5, "secondary text"],
    ["--info", "--background", 3, "a status mark, at work"],
    ["--ring", "--background", 3, "the focus ring"],
];

export function checkBrand (brand, css = kitThemeCss()) {
    const themes = { light: block(css, ":root,\n.light"), dark: { ...block(css, ":root,\n.light"), ...block(css, ".dark") } };
    return Object.entries(themes).flatMap(([theme, decls]) =>
        PAIRS.map(([fg, bg, min, what]) => {
            const ratio = contrast(resolve(decls, fg, brand), resolve(decls, bg, brand));
            return { theme, fg, bg, what, min, ratio: round(ratio, 2), ok: ratio >= min };
        }));
}

/** The tokens that are the light primary itself: their pairs decide how dark it must be. */
const PRIMARY = new Set(["--primary", "--link", "--ring"]);

/**
 * The theme for a main colour: its hue; a chroma that gives the dark theme's primary (the kit's
 * `0.21 × chroma`) the colour's own saturation; the colour as the light primary. The kit's own
 * pairs (`checkBrand`) then decide what is kept:
 * - the light primary is darkened, at the same hue and chroma, until white text on it and it as a
 *   link on the kit's page and cards hold 4.5:1 (the page is a hair darker than white, so a colour
 *   checked against white alone can land at 4.49:1 there);
 * - where the kit's fixed lightnesses still fail at this hue, the chroma is lowered until every
 *   pair passes. At the same OKLCH lightness a teal, a green or an orange is brighter than the
 *   kit's blue, so white on the dark theme's primary (L 0.56) can fall under 4.5:1; a greyer
 *   primary there is darker. Lightness is the kit's and stays.
 */
export function brandFromColour (text, css = kitThemeCss()) {
    const given = toDisplayable(parseColour(text));
    const hue = round(given.h, 2);
    const chroma = round(given.c / 0.21, 2);
    const failing = (brand) => checkBrand(brand, css).filter((c) => !c.ok);
    const lightPrimaryFails = (colour) =>
        failing({ hue, chroma, primary: formatOklch(colour) }).filter((c) => c.theme === "light" && (PRIMARY.has(c.fg) || PRIMARY.has(c.bg)));

    const notes = [];
    let primary = given;
    const darkened = lightPrimaryFails(given)[0];
    while (lightPrimaryFails(primary).length > 0 && primary.l > 0.2) primary = toDisplayable({ ...primary, l: primary.l - 0.005 });
    const brand = { hue, chroma, primary: formatOklch(primary) };
    if (darkened) notes.push(`darkened from ${formatOklch(given)} to ${brand.primary}: on the brand's own colour, ${darkened.what} is ${darkened.ratio}:1`);

    let fails = failing(brand);
    const lowered = fails[0];
    while (fails.length > 0 && brand.chroma > 0) {
        brand.chroma = round(Math.max(0, brand.chroma - 0.01), 2);
        fails = failing(brand);
    }
    if (lowered) notes.push(`chroma lowered from ${chroma} to ${brand.chroma}: at the kit's lightness, ${lowered.what} (${lowered.theme}) is ${lowered.ratio}:1 at ${chroma}`);
    if (chroma < 0.2) notes.push(`a near-grey colour (chroma ${chroma}): the kit's blues, which say "at work", turn grey too. A more saturated brand colour keeps them telling.`);
    if (chroma > 1.5) notes.push(`a very saturated colour (chroma ${chroma}): the kit's blues will be louder than it is tuned for`);
    return { brand, notes };
}

// ---- The command. ----

function report (brand, checks, notes = []) {
    const lines = [`hue ${brand.hue}, chroma ${brand.chroma}, primary ${brand.primary}`, ...notes.map((n) => `  note: ${n}`), ""];
    for (const c of checks) lines.push(`  ${c.ok ? "ok  " : "FAIL"} ${c.theme.padEnd(5)} ${c.what.padEnd(26)} ${String(c.ratio).padStart(5)}:1 (needs ${c.min})`);
    return lines.join("\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const args = process.argv.slice(2);
    const tokens = JSON.parse(readFileSync(tokensPath, "utf8"));
    let brand;
    let notes = [];
    if (args.includes("--check")) {
        brand = tokens.brand;
    } else {
        const colour = args.find((a) => !a.startsWith("--"));
        if (!colour) {
            process.stderr.write("usage: node scripts/brand-theme.mjs <#RRGGBB | oklch(L C H)> [--write] | --check\n");
            process.exit(2);
        }
        ({ brand, notes } = brandFromColour(colour));
    }
    const checks = checkBrand(brand);
    process.stdout.write(`${report(brand, checks, notes)}\n`);
    if (args.includes("--write")) {
        tokens.brand = { ...tokens.brand, hue: brand.hue, chroma: brand.chroma, primary: brand.primary };
        writeFileSync(tokensPath, `${JSON.stringify(tokens, null, 4)}\n`);
        process.stdout.write("written to profil/tokens.json (then: pnpm tokens)\n");
    }
    process.exit(checks.every((c) => c.ok) ? 0 : 1);
}
