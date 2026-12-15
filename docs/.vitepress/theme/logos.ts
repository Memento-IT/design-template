import tokens from "../../../profil/tokens.json";

/**
 * The files in logo/, by the path profil/tokens.json names them with ("logo/x.svg"), as URLs the
 * built site serves: the profile says which logos there are, the pages show them from there.
 */
const urls = import.meta.glob<string>("../../../logo/*", { eager: true, query: "?url", import: "default" });

export function logoUrl (file: string): string {
    const url = urls[`../../../${file}`];
    // test/tokens.spec.ts catches it first: every file the profile names is in the repo.
    if (!url) throw new Error(`profil/tokens.json names ${file}, which is not in logo/`);
    return url;
}

export type Ground = "light" | "dark";
type LogoFile = { file: string; ground: Ground | "any" };

// Read loosely: a company may list no logo for one ground (`site.light` left out, no file made for
// a light ground), and the JSON's own type would say every one is there.
const files = tokens.logo.files as LogoFile[];
const site = tokens.logo.site as Partial<Record<Ground, string>>;

/**
 * The logo the site shows in one theme, and the panel it needs there. The profile's `site` choice
 * for that theme, else a file made for that ground or for any ground; else the other theme's
 * logo, drawn on a panel of its own ground (`panel`: wrap it in an element with that class and
 * `bg-background`), since a logo is shown as delivered, never recoloured to fit.
 */
export function siteLogo (theme: Ground): { src: string; panel?: Ground } {
    const own = site[theme] ?? files.find(f => f.ground === theme)?.file ?? files.find(f => f.ground === "any")?.file;
    if (own) return { src: logoUrl(own) };
    const other: Ground = theme === "light" ? "dark" : "light";
    const theirs = site[other] ?? files.find(f => f.ground === other)?.file;
    if (!theirs) throw new Error("profil/tokens.json lists no logo");
    return { src: logoUrl(theirs), panel: other };
}

/** The logo the pages show as "the logo" (its clear space, the don'ts), with the ground to draw it on. */
export function mainLogo (): { src: string; ground: Ground } {
    const logo = siteLogo("light");
    return { src: logo.src, ground: logo.panel ?? "light" };
}
