<script setup lang="ts">
import { Button } from "@memento/ui/button";
import { type Status, StatusDot } from "@memento/ui/status-dot";

/**
 * The kit's colours that carry the brand or a meaning, as an app draws them in this theme: each
 * in the light theme and the dark one (`light` and `dark` pin a panel to a theme, whatever the
 * page's), with a part that uses it.
 */
const THEMES = [
    { theme: "light", label: "Light" },
    { theme: "dark", label: "Dark" }
] as const;
const ROWS: { token: string; name: string; meaning: string; status?: Status; word?: string }[] = [
    { token: "primary", name: "Primary", meaning: "The one filled button of a page, a ticked box, a switch that is on." },
    { token: "link", name: "Link", meaning: "Links, and text in the brand's colour." },
    { token: "info", name: "At work", meaning: "The product at work: running, syncing.", status: "running", word: "Running" },
    { token: "warning", name: "Waits on you", meaning: "An approval, a step only you can take.", status: "waiting", word: "Needs approval" },
    { token: "destructive", name: "Broken", meaning: "Broken or urgent, and actions that delete.", status: "failed", word: "Failed" }
];
</script>

<template>
  <div class="grid gap-3 lg:grid-cols-2">
    <section
      v-for="t in THEMES"
      :key="t.theme"
      :aria-label="`${t.label} theme`"
      class="rounded-xl border border-border bg-background p-4 text-foreground"
      :class="t.theme"
    >
      <h3 class="m-0 mb-1 text-xs font-medium text-muted-foreground">
        {{ t.label }}
      </h3>
      <ul class="rows m-0 list-none p-0">
        <li
          v-for="row in ROWS"
          :key="row.token"
          class="flex items-center gap-3 py-2.5"
        >
          <span
            class="size-8 shrink-0 rounded-md ring-1 ring-border"
            :style="{ background: `var(--${row.token})` }"
          />
          <span class="min-w-0 flex-1">
            <span class="block text-sm font-medium">{{ row.name }}</span>
            <span class="block text-xs text-muted-foreground">{{ row.meaning }}</span>
          </span>
          <span class="flex w-36 shrink-0 justify-end text-sm max-sm:w-28">
            <Button
              v-if="row.token === 'primary'"
              size="sm"
            >Save</Button>
            <a
              v-else-if="row.token === 'link'"
              href="#the-kit-s-colours-in-this-theme"
            >Show all</a>
            <span
              v-else
              class="inline-flex items-center gap-1.5"
            ><StatusDot
              decorative
              :status="row.status!"
            />{{ row.word }}</span>
          </span>
        </li>
      </ul>
    </section>
  </div>
</template>
