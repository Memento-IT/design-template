import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { defineLoader } from "vitepress";

/** A colour of the palette: its name, its codes, and what it is for in the manual's words. */
export interface Colour {
    key: string
    name: string
    hex: string
    rgb: string
    use: string
}

/**
 * A face: its family, what it is for, its licence, its files in fonts/ (none when they are not
 * shipped here), and the property to draw a sample in it with: the kit's own for the two it reads
 * (what the apps draw with), tokens.css's for any other.
 */
export interface Face {
    key: string
    family: string
    use: string
    license: string
    files: string[]
    css: string
}

/** A logo file, the ground it is made for (`any`: it reads on both), and when it is used. */
export interface Logo {
    file: string
    name: string
    ground: "light" | "dark" | "any"
    use: string
}

export interface Profile {
    source: { title: string; date: string }
    /** The theme's three values over the kit, and the theme apps start in. */
    brand: { hue: number; chroma: number; primary: string; defaultMode: string }
    colours: Colour[]
    faces: Face[]
    logos: Logo[]
    /** The manual's clear space in words; null when the company has not set one. */
    clearSpace: string | null
}

declare const data: Profile;
export { data };

const FILE = fileURLToPath(new URL("../../profil/tokens.json", import.meta.url));

/** "brandDark" → "Brand dark", "brand600" → "Brand 600". */
const label = (key: string) => {
    const words = key.replace(/([A-Z])/g, " $1").replace(/(\D)(\d)/, "$1 $2").toLowerCase();
    return words.charAt(0).toUpperCase() + words.slice(1);
};
/** As scripts/build-tokens.mjs names the face's property: "onAir" → "on-air". */
const kebab = (name: string) => name.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`).replace(/(\D)(\d)/, "$1-$2");
const rgb = (hex: string) => [1, 3, 5].map(i => Number.parseInt(hex.slice(i, i + 2), 16)).join(", ");
/** A section's entries without its notes (`$description`). */
const entries = <T>(section: Record<string, unknown>) => Object.entries(section).filter(([key]) => !key.startsWith("$")) as Array<[string, T]>;

/** The profile, read from profil/tokens.json at build time, so the pages never drift from it. */
export default defineLoader({
    watch: [FILE],
    load (): Profile {
        const tokens = JSON.parse(readFileSync(FILE, "utf8"));
        return {
            source: tokens.source,
            brand: { hue: tokens.brand.hue, chroma: tokens.brand.chroma, primary: tokens.brand.primary, defaultMode: tokens.brand.defaultMode },
            colours: entries<{ hex: string; use: string }>(tokens.color).map(([key, c]) => ({ key, name: label(key), hex: c.hex, rgb: rgb(c.hex), use: c.use })),
            faces: entries<{ family: string; use: string; license: string; files: string | string[] | null }>(tokens.font).map(([key, f]) => ({
                key,
                family: f.family,
                use: f.use,
                license: f.license,
                files: f.files === null ? [] : [f.files].flat(),
                css: key === "sans" || key === "mono" ? `var(--font-${key})` : `var(--profil-font-${kebab(key)})`
            })),
            logos: tokens.logo.files,
            clearSpace: tokens.logo.clearSpace ?? null
        };
    }
});
