import { describe, expect, it } from "vitest";

// @ts-expect-error -- a plain .mjs script, untyped on purpose.
import { brandFromColour, checkBrand, contrast, formatOklch, parseColour, toDisplayable } from "../scripts/brand-theme.mjs";

const WHITE = { l: 1, c: 0, h: 0 };
const BLACK = { l: 0, c: 0, h: 0 };

describe("brandFromColour", () => {
    it("gives Memento IT's blue about the kit's own defaults, its primary unchanged", () => {
        const { brand, notes } = brandFromColour("#005CB9");
        expect(Math.round(brand.hue)).toBe(256);
        expect(Math.abs(brand.chroma - 0.76)).toBeLessThanOrEqual(0.03);
        expect(brand.primary).toBe(formatOklch(toDisplayable(parseColour("#005CB9"))));
        expect(notes).toEqual([]);
    });

    it("darkens a light yellow, at its hue, until white text on it holds 4.5:1", () => {
        const given = parseColour("#FDE047");
        const { brand, notes } = brandFromColour("#FDE047");
        const primary = parseColour(brand.primary);
        expect(primary.l).toBeLessThan(given.l);
        expect(primary.h).toBeCloseTo(given.h, 1);
        expect(contrast(WHITE, primary)).toBeGreaterThanOrEqual(4.5);
        expect(notes[0]).toMatch(/^darkened from/);
    });

    it("lowers the chroma of a teal whose dark-theme primary fails at the kit's lightness", () => {
        const { brand, notes } = brandFromColour("#0F766E");
        expect(brand.chroma).toBeLessThan(0.41);
        expect(checkBrand(brand).filter((c: { ok: boolean }) => !c.ok)).toEqual([]);
        expect(notes).toEqual([expect.stringMatching(/^chroma lowered from 0\.41/)]);
    });
});

describe("parseColour", () => {
    it("reads hex and oklch(), its lightness as a fraction or a percentage", () => {
        expect(parseColour("#FFFFFF").l).toBeCloseTo(1, 3);
        expect(parseColour("#FFFFFF").c).toBeCloseTo(0, 3);
        const blue = parseColour("#005cb9");
        expect(blue.h).toBeCloseTo(255.8, 0);
        expect(blue.l).toBeCloseTo(0.4855, 3);
        expect(parseColour("oklch(0.485 0.164 256)")).toEqual({ l: 0.485, c: 0.164, h: 256 });
        expect(parseColour("oklch(48.5% 0.164 256)")).toEqual({ l: 0.485, c: 0.164, h: 256 });
        expect(() => parseColour("teal")).toThrow(/not a colour/);
    });
});

describe("contrast", () => {
    it("is 21:1 for white on black, either way round", () => {
        expect(contrast(WHITE, BLACK)).toBeCloseTo(21, 6);
        expect(contrast(BLACK, WHITE)).toBeCloseTo(21, 6);
    });
});
