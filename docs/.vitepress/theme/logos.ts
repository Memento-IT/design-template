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
