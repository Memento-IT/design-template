<script setup lang="ts">
import { Download } from "lucide-vue-next";

import { logoUrl } from "../../.vitepress/theme/logos";
import { COMPANY } from "../../.vitepress/site";
import { data as profile } from "../profile.data";

/**
 * Every logo the profile lists, each on the ground it is made for (`light` and `dark` pin a panel
 * to that theme, whatever the page's; a file for any ground is shown on light), with its file to
 * download.
 */
const logos = profile.logos.map(logo => {
    const fileName = logo.file.replace(/^logo\//, "");
    const panel = logo.ground === "dark" ? "dark" : "light";
    return { ...logo, fileName, panel, format: fileName.split(".").pop()?.toUpperCase() ?? "", src: logoUrl(logo.file) };
});
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <div
      v-for="logo in logos"
      :key="logo.file"
      class="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card"
    >
      <div
        class="flex h-40 items-center justify-center bg-background px-8"
        :class="logo.panel"
      >
        <img
          :alt="`${COMPANY} logo, ${logo.name.toLowerCase()}`"
          class="h-14 w-auto max-w-full"
          :src="logo.src"
        >
      </div>
      <div class="flex items-start justify-between gap-3 border-t border-border p-3">
        <div class="min-w-0">
          <div class="text-sm font-medium">
            {{ logo.name }}
          </div>
          <div class="text-xs text-muted-foreground">
            {{ logo.use }}
          </div>
        </div>
        <a
          :aria-label="`Download ${logo.fileName}`"
          class="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-lg border border-input bg-card px-2.5 text-xs font-medium text-foreground no-underline shadow-xs outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
          :download="logo.fileName"
          :href="logo.src"
        >
          <Download
            aria-hidden="true"
            class="size-3.5"
          /> {{ logo.format }}
        </a>
      </div>
    </div>
  </div>
</template>
