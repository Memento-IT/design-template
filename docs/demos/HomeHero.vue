<script setup lang="ts">
import { Button } from "@memento/ui/button";
import { Callout } from "@memento/ui/callout";
import { ListRow } from "@memento/ui/list-row";

import tokens from "../../profil/tokens.json";
import { logoUrl } from "../.vitepress/theme/logos";
import { COMPANY } from "../.vitepress/site";

/**
 * The company's logo beside a piece of one of its apps, in its theme: what the site is about, at a
 * glance. TODO(design-repo): the line under the logo and the rows are the company's own words and
 * world (docs/WRITING.md, «Words»).
 */
const logo = { light: logoUrl(tokens.logo.site.light), dark: logoUrl(tokens.logo.site.dark) };
</script>

<template>
  <div class="grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
    <div class="flex flex-col gap-4">
      <img
        :alt="COMPANY"
        class="h-10 w-auto self-start dark:hidden"
        :src="logo.light"
      >
      <img
        :alt="COMPANY"
        class="hidden h-10 w-auto self-start dark:block"
        :src="logo.dark"
      >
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
