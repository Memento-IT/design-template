// The design site: the company's profile and the kit in its theme, shown with the kit itself.
// VitePress for the pages, with a theme of our own built from the kit (a sidebar frame and an
// inset panel, as Atlas' console) rather than VitePress's default theme, whose global styles would
// restyle the very components the site shows. The kit comes from node_modules, as in an app.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { mementoUiOptimizeDeps } from "@memento/ui/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitepress";

import { COMPANY, THEME_SCRIPT } from "./site";

const root = (path: string) => fileURLToPath(new URL(`../../${path}`, import.meta.url));

/** A page's title and lead, from its frontmatter (the layout shows them; the markdown has no h1). */
function frontmatter (file: string): { title: string; description: string } {
    // In dev, VitePress hands a hot-updated page's path joined to the source folder twice.
    const docs = root("docs/");
    const path = file.slice(Math.max(0, file.lastIndexOf(docs)));
    let head = "";
    try {
        head = /^---\n([\s\S]*?)\n---/.exec(readFileSync(path, "utf8"))?.[1] ?? "";
    } catch {
        // Not found: the page is indexed without its title.
    }
    const field = (name: string) => new RegExp(`^${name}:\\s*(.*)$`, "m").exec(head)?.[1]?.trim().replace(/^["']|["']$/g, "") ?? "";
    return { title: field("title"), description: field("description") };
}

const HEADING = /<h(\d*).*?>(.*?<a.*? href="#.*?".*?>.*?<\/a>)<\/h\1>/gi;
const HEADING_CONTENT = /(.*?)<a.*? href="#(.*?)".*?>.*?<\/a>/i;
const text = (html: string) => html
    // A demo's source is code, not words to find the page by.
    .replace(/<div class="language-[\s\S]*?<\/pre><\/div>/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/**
 * VitePress's own split of a page into its sections, with the page itself as the first one (its
 * frontmatter title and lead and what comes before the first heading) and its title as every
 * section's parent, since the pages have no h1.
 */
function* sections (file: string, html: string) {
    const { title, description } = frontmatter(file);
    const parts = html.split(HEADING);
    const intro = parts.shift() ?? "";
    if (title) yield { anchor: "", titles: [title], text: `${description} ${text(intro)}` };
    const parents: string[] = title ? [title] : [];
    for (let i = 0; i < parts.length; i += 3) {
        const level = Number.parseInt(parts[i]!) - 1;
        const match = HEADING_CONTENT.exec(parts[i + 1] ?? "");
        const heading = (match?.[1] ?? "").replace(/<[^>]*>/g, "").trim();
        if (!heading) continue;
        parents.length = level;
        parents[level] = heading;
        yield { anchor: match?.[2] ?? "", titles: parents.filter(Boolean), text: text(parts[i + 2] ?? "") };
    }
}

export default defineConfig({
    // TODO(design-repo): the language of the company's people, which the site is written in
    // (docs/WRITING.md), as a BCP 47 tag ("nb", "sv", "en-GB"); the theme's own words (Layout,
    // SiteNav, SiteSearch, nav.ts) are in it too.
    lang: "en-GB",
    title: `${COMPANY} design`,
    titleTemplate: `:title · ${COMPANY} design`,
    description: `${COMPANY}'s design: the logo, the colours and the type, and the kit its apps are built from, in its theme.`,
    // The server (oauth2-proxy or nginx, deploy/) serves the files as they are: links end in .html.
    cleanUrls: false,
    // The writers' guide for the site itself, not a page of it.
    srcExclude: ["WRITING.md"],
    lastUpdated: false,
    head: [
        // TODO(design-repo): the company's icons, from its logo pack (a favicon.ico and an
        // apple-touch-icon.png beside it in docs/public/ when the pack has them).
        ["link", { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
        ["meta", { name: "robots", content: "noindex, nofollow" }],
        // The stored theme before the first paint, the profile's default without one (site.ts).
        ["script", {}, THEME_SCRIPT]
    ],
    // The site's search (theme/SiteSearch.vue) reads VitePress's local index.
    themeConfig: { search: { provider: "local", options: { miniSearch: { _splitIntoSections: (file: string, html: string) => sections(file, html) } } } },
    // A demo's run of plain elements (five or more, no binding) is compiled to one cached static
    // chunk, and in the built site (Vue 3.5.47, VitePress 1.6.4) such a chunk inside a <Demo> never
    // mounts: the typography specimen's weights came out empty, as they do on memento-design's
    // site. Without the caching every demo renders, for a few more nodes per render.
    vue: { template: { compilerOptions: { hoistStatic: false } } },
    markdown: {
        theme: { light: "github-light-default", dark: "github-dark-default" },
        lineNumbers: false
    },
    vite: {
        // VitePress 1 runs its own Vite (5); @tailwindcss/vite is typed against the repo's, and works on both.
        plugins: [tailwindcss() as never],
        // The kit is .vue and .ts source in node_modules: VitePress's own plugins compile it, and
        // what it imports is pre-bundled at start, so the dev server does not re-bundle and reload a
        // page when a demo first loads one (@memento/ui/vite).
        optimizeDeps: mementoUiOptimizeDeps,
        ssr: {
            // Source packages and CSS-importing ones: let Vite transform them for the static build.
            noExternal: ["@memento/ui", "openvue", "@openvue/core", "vue-sonner"]
        },
        // The profile, the logos and theme.css are outside docs/.
        server: { fs: { allow: [root("")] } },
        // One bundle for the whole kit's gallery is expected.
        build: { chunkSizeWarningLimit: 2000 }
    }
});
