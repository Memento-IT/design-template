<script setup lang="ts">
import { House } from "lucide-vue-next";
import { withBase } from "vitepress";

import { cn } from "@memento/ui";

import { COMPANY } from "../site";
import { siteLogo } from "./logos";
import { NAV } from "./nav";

/** The menu, in the sidebar on a desktop and in a sheet on a phone. */
const props = defineProps<{ path: string }>();
const emit = defineEmits<{ navigate: [] }>();

const logo = { light: siteLogo("light"), dark: siteLogo("dark") };
const row = "flex min-h-8 items-center gap-2.5 rounded-md px-2.5 text-sm text-sidebar-foreground/80 no-underline outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring max-md:min-h-11";
const current = (link: string) => props.path === link;
</script>

<template>
  <div class="flex h-full flex-col gap-3 px-3 py-3">
    <a
      class="flex min-h-9 items-center gap-2 rounded-md px-1 text-sidebar-foreground no-underline outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
      :href="withBase('/index.html')"
      @click="emit('navigate')"
    >
      <!-- One logo per theme; a logo made only for the other ground sits on a panel of its own
           ground (logos.ts). The panel is an inner element: `dark` on the outer one would turn
           its own `dark:` classes on. -->
      <span class="shrink-0 dark:hidden">
        <span
          class="block"
          :class="logo.light.panel && [logo.light.panel, 'rounded-md bg-background p-1']"
        >
          <img
            alt=""
            class="block h-7 w-auto max-w-24 object-contain object-left"
            :src="logo.light.src"
          >
        </span>
      </span>
      <span class="hidden shrink-0 dark:block">
        <span
          class="block"
          :class="logo.dark.panel && [logo.dark.panel, 'rounded-md bg-background p-1']"
        >
          <img
            alt=""
            class="block h-7 w-auto max-w-24 object-contain object-left"
            :src="logo.dark.src"
          >
        </span>
      </span>
      <span class="leading-tight">
        <span class="block text-sm font-semibold">{{ COMPANY }}</span>
        <span class="block text-xs text-muted-foreground">Design</span>
      </span>
    </a>

    <nav
      aria-label="Site"
      class="min-h-0 flex-1 overflow-y-auto"
    >
      <a
        :aria-current="current('/index.html') ? 'page' : undefined"
        :class="cn(row, current('/index.html') && 'bg-sidebar-accent font-medium text-sidebar-accent-foreground')"
        :href="withBase('/index.html')"
        @click="emit('navigate')"
      >
        <House
          aria-hidden="true"
          class="size-4 shrink-0"
          :class="current('/index.html') ? '' : 'text-muted-foreground'"
        />
        Start
      </a>
      <div
        v-for="section in NAV"
        :key="section.label"
        :aria-labelledby="`nav-${section.label.replace(/\s+/g, '-')}`"
        class="mt-4"
        role="group"
      >
        <div
          :id="`nav-${section.label.replace(/\s+/g, '-')}`"
          class="flex items-center gap-2 px-2.5 pb-1 text-xs font-medium text-muted-foreground"
        >
          <component
            :is="section.icon"
            aria-hidden="true"
            class="size-3.5"
          />
          {{ section.label }}
        </div>
        <ul class="m-0 flex list-none flex-col gap-0.5 p-0">
          <li
            v-for="item in section.items"
            :key="item.link"
          >
            <a
              :aria-current="current(item.link) ? 'page' : undefined"
              :class="cn(row, 'pl-8', current(item.link) && 'bg-sidebar-accent font-medium text-sidebar-accent-foreground')"
              :href="withBase(item.link)"
              @click="emit('navigate')"
            >{{ item.label }}</a>
          </li>
        </ul>
      </div>
    </nav>
  </div>
</template>
