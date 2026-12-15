import { existsSync, readFileSync } from "node:fs";

import { themeScript } from "@memento/ui/theme";
import { describe, expect, it } from "vitest";

// @ts-expect-error -- a plain .mjs script, untyped on purpose.
import { checkBrand } from "../scripts/brand-theme.mjs";
// @ts-expect-error -- a plain .mjs script, untyped on purpose.
import { cssPath, entries, jsonPath, renderTokensCss } from "../scripts/build-tokens.mjs";
import { THEME_KEY, THEME_SCRIPT } from "../docs/.vitepress/site";

const tokens = JSON.parse(readFileSync(jsonPath, "utf8"));
const theme = readFileSync(new URL("../theme.css", import.meta.url), "utf8");
const inRepo = (path: string) => existsSync(new URL(`../${path}`, import.meta.url));

describe("the brand profile", () => {
    it("profil/tokens.css is generated from profil/tokens.json (run `pnpm tokens`)", () => {
        expect(readFileSync(cssPath, "utf8")).toBe(renderTokensCss(tokens));
    });

    it("every colour is a six-digit hex", () => {
        for (const [, color] of entries(tokens.color)) expect((color as { hex: string }).hex).toMatch(/^#[0-9A-F]{6}$/);
    });

    it("brand has the theme's three values and the theme apps start in", () => {
        expect(tokens.brand.hue).toBeGreaterThanOrEqual(0);
        expect(tokens.brand.hue).toBeLessThan(360);
        expect(tokens.brand.chroma).toBeGreaterThanOrEqual(0);
        expect(tokens.brand.primary).toMatch(/^oklch\([\d.]+ [\d.]+ [\d.]+\)$/);
        expect(["system", "light", "dark"]).toContain(tokens.brand.defaultMode);
    });

    it("the kit draws every pair of the theme legibly, light and dark (`pnpm brand --check`)", () => {
        expect(checkBrand(tokens.brand).filter((c: { ok: boolean }) => !c.ok)).toEqual([]);
    });

    it("every logo and face the profile lists is in the repo, with what it is for", () => {
        const logos: Array<{ file: string; ground: string; use: string }> = tokens.logo.files;
        expect(logos.length).toBeGreaterThan(0);
        for (const logo of logos) {
            expect(["light", "dark", "any"], logo.file).toContain(logo.ground);
            expect(logo.use, logo.file).toBeTruthy();
        }
        // Words a reader can measure, or null: the company has not set one.
        expect(tokens.logo.clearSpace === null || (typeof tokens.logo.clearSpace === "string" && tokens.logo.clearSpace !== "")).toBe(true);
        const faces = entries(tokens.font) as Array<[string, { use: string; files: string | string[] | null }]>;
        for (const [name, face] of faces) expect(face.use, name).toBeTruthy();
        const fonts = faces.flatMap(([, f]) => (f.files === null ? [] : [f.files].flat()));
        // `site` may leave a theme out (logos.ts then picks another file).
        for (const path of [...logos.map(l => l.file), ...Object.values<string>(tokens.logo.site ?? {}), ...fonts]) expect(inRepo(path), path).toBe(true);
    });

    it("theme.css gives the kit's faces the profile's families, and sets no other", () => {
        const face = (name: string) => new RegExp(`^\\s*--font-${name}:\\s*([^;]+);`, "m").exec(theme)?.[1];
        expect(face("sans")).toContain(`'${tokens.font.sans.family}'`);
        if (tokens.font.mono) expect(face("mono")).toContain(`'${tokens.font.mono.family}'`);
        else expect(face("mono")).toBeUndefined();
        expect([...theme.matchAll(/^\s*--font-([\w-]+):/gm)].map(m => m[1]).filter(name => name !== "sans" && name !== "mono")).toEqual([]);
    });
});

describe("the site", () => {
    it("starts in the profile's theme: its head script is the kit's themeScript with the site's key", () => {
        expect(THEME_SCRIPT).toBe(themeScript({ storageKey: THEME_KEY, defaultMode: tokens.brand.defaultMode }));
    });
});
