<script setup lang="ts">
import { X } from "lucide-vue-next";

import tokens from "../../../profil/tokens.json";
import { logoUrl } from "../../.vitepress/theme/logos";
import { COMPANY } from "../../.vitepress/site";

/**
 * Three ways to spoil a logo, drawn so the reader recognises them. TODO(design-repo): the
 * company's manual may name others; draw the ones it names.
 */
const logo = logoUrl(tokens.logo.site.light);
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-3">
    <figure class="m-0 flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div class="light flex h-28 items-center justify-center overflow-hidden bg-background px-6">
        <img
          alt=""
          class="h-8 w-auto"
          :src="logo"
          style="transform: scaleX(1.45)"
        >
      </div>
      <figcaption class="flex items-center gap-1.5 border-t border-border p-3 text-sm">
        <X
          aria-hidden="true"
          class="size-4 text-destructive"
        /> Stretched
      </figcaption>
    </figure>
    <figure class="m-0 flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div class="light flex h-28 items-center justify-center overflow-hidden bg-background px-6">
        <img
          alt=""
          class="h-8 w-auto"
          :src="logo"
          style="filter: invert(40%) sepia(90%) saturate(600%) hue-rotate(300deg)"
        >
      </div>
      <figcaption class="flex items-center gap-1.5 border-t border-border p-3 text-sm">
        <X
          aria-hidden="true"
          class="size-4 text-destructive"
        /> Recoloured
      </figcaption>
    </figure>
    <figure class="m-0 flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div class="light flex h-28 items-center justify-center overflow-hidden bg-background px-6">
        <span
          aria-hidden="true"
          class="font-serif text-2xl text-primary italic"
        >{{ COMPANY }}</span>
      </div>
      <figcaption class="flex items-center gap-1.5 border-t border-border p-3 text-sm">
        <X
          aria-hidden="true"
          class="size-4 text-destructive"
        /> Typed instead, in another font
      </figcaption>
    </figure>
  </div>
</template>
