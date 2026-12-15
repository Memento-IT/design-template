<script setup lang="ts">
import { Boxes, Palette } from "lucide-vue-next";
import { withBase } from "vitepress";

import { COMPANY } from "../.vitepress/site";

const PARTS = [
    {
        icon: Palette,
        title: "The profile",
        text: "The logo, the colours and the type, with their codes and files to download. For anything made in the company's name: slides, documents, posts, signs.",
        links: [["Logo", "/profile/logo.html"], ["Colours", "/profile/colours.html"], ["Typography", "/profile/typography.html"]]
    },
    {
        icon: Boxes,
        title: "The kit",
        text: `The parts every ${COMPANY} app is built from, drawn in its colours and type. For developers.`,
        links: [["Gallery", "/kit/gallery.html"], ["Install", "/kit/install.html"]]
    }
];
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2">
    <section
      v-for="part in PARTS"
      :key="part.title"
      class="flex flex-col gap-2 rounded-xl border border-border bg-card p-4"
    >
      <h3 class="m-0 flex items-center gap-2 text-sm">
        <component
          :is="part.icon"
          aria-hidden="true"
          class="size-4 text-muted-foreground"
        />
        {{ part.title }}
      </h3>
      <p class="m-0 flex-1 text-sm text-muted-foreground">
        {{ part.text }}
      </p>
      <ul class="m-0 flex list-none flex-wrap gap-x-3 gap-y-1 p-0 text-sm">
        <li
          v-for="[label, link] in part.links"
          :key="link"
        >
          <a
            class="text-link underline-offset-4 hover:underline"
            :href="withBase(link!)"
          >{{ label }}</a>
        </li>
      </ul>
    </section>
  </div>
</template>
