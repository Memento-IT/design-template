<script setup lang="ts">
import { Button } from "@memento/ui/button";
import { Callout } from "@memento/ui/callout";
import { ListRow } from "@memento/ui/list-row";

import { siteLogo } from "../.vitepress/theme/logos";
import { COMPANY } from "../.vitepress/site";

/**
 * The company's logo beside a piece of one of its apps, in its theme: what the site is about, at a
 * glance. TODO(design-repo): the line under the logo and the rows are the company's own words and
 * world (docs/WRITING.md, «Words»).
 */
const logo = { light: siteLogo("light"), dark: siteLogo("dark") };
</script>

<template>
  <div class="grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
    <div class="flex flex-col gap-4">
      <span class="self-start dark:hidden">
        <span
          class="block"
          :class="logo.light.panel && [logo.light.panel, 'rounded-lg bg-background p-2']"
        >
          <img
            :alt="COMPANY"
            class="block h-10 w-auto"
            :src="logo.light.src"
          >
        </span>
      </span>
      <span class="hidden self-start dark:block">
        <span
          class="block"
          :class="logo.dark.panel && [logo.dark.panel, 'rounded-lg bg-background p-2']"
        >
          <img
            :alt="COMPANY"
            class="block h-10 w-auto"
            :src="logo.dark.src"
          >
        </span>
      </span>
      <p class="m-0 max-w-sm text-sm text-muted-foreground">
        One colour, one face, and the kit every {{ COMPANY }} app is built from, in its look.
      </p>
    </div>
    <div class="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
      <div class="flex items-center justify-between gap-3">
        <span class="text-base font-semibold">Orders</span>
        <Button size="sm">
          New order
        </Button>
      </div>
      <div class="rows">
        <ListRow
          meta="Nordvik Trading AS"
          monogram="NT"
          status="running"
          time="09:14"
          title="Order 1042 · packing"
        />
        <ListRow
          meta="Solberg Bygg AS"
          monogram="SB"
          status="waiting"
          time="08:30"
          title="Order 1041 · needs your approval"
        />
        <ListRow
          meta="Lia Interiør AS"
          monogram="LI"
          status="done"
          time="Mon"
          title="Order 1038 · delivered"
        />
      </div>
      <Callout status="failed">
        Order 1039 could not be invoiced. It will try again at 12:00.
      </Callout>
    </div>
  </div>
</template>
