import type { Component } from "vue";
import { Boxes, Palette } from "lucide-vue-next";

/** One page in the menu. Paths end in .html (config.ts, `cleanUrls`). */
export interface NavLink {
    label: string
    link: string
}

/** A section of the menu: its heading, its icon and its pages. */
export interface NavSection {
    label: string
    icon: Component
    items: NavLink[]
}

/**
 * The site's menu, for its two readers: the profile (anyone making something in the company's
 * name) first, then the kit in the company's look, for developers.
 */
export const NAV: NavSection[] = [
    {
        label: "Profile",
        icon: Palette,
        items: [
            { label: "Logo", link: "/profile/logo.html" },
            { label: "Colours", link: "/profile/colours.html" },
            { label: "Typography", link: "/profile/typography.html" }
        ]
    },
    {
        label: "The kit",
        icon: Boxes,
        items: [
            { label: "Gallery", link: "/kit/gallery.html" },
            { label: "Install", link: "/kit/install.html" }
        ]
    }
];

/** The section a page is in, for the top bar's trail. */
export function sectionOf (path: string): NavSection | undefined {
    return NAV.find(section => section.items.some(item => item.link === path));
}
