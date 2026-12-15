// The site's own names, in one place: the company's, its repository's, and the theme the site
// starts in. config.ts and the theme read them from here.
import type { ThemeMode } from "@memento/ui";

import pkg from "../../package.json";
import tokens from "../../profil/tokens.json";

/** TODO(design-repo): the company's name, as it writes it. */
export const COMPANY = "Example";

/** TODO(design-repo): the repository on GitHub, for the top bar's link. */
export const REPO = "https://github.com/Example/design";

/** Where the kit's own pages are: how each part is used is written once there, not copied here. */
export const KIT_SITE = "https://design.mementoit.no";

/**
 * The browser's key for the reader's theme, the package's name ("@example/design" →
 * "example-design-theme"), so no two companies' sites share one. scripts/site-gates.mjs derives
 * the same.
 */
export const THEME_KEY = `${pkg.name.replace(/^@/, "").replace(/\//g, "-")}-theme`;

/** The theme a reader who never chose gets: the profile's (a dark-only product says "dark"). */
export const DEFAULT_MODE = tokens.brand.defaultMode as ThemeMode;

/**
 * The kit's `themeScript()` with the site's key and default, for the page's <head>: the stored
 * theme before the first paint. A copy, because config.ts runs in Node, which does not load the
 * kit's TypeScript from node_modules; test/tokens.spec.ts fails when it no longer matches the kit's.
 */
export const THEME_SCRIPT = `(()=>{let m;try{m=localStorage.getItem(${JSON.stringify(THEME_KEY)})}catch{}m=m===null||m===undefined?${JSON.stringify(DEFAULT_MODE)}:(m==='light'||m==='dark'?m:'system');const d=m==='dark'||(m==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light'})()`;
