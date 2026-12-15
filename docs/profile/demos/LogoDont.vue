<script setup lang="ts">
import { X } from "lucide-vue-next";

import { mainLogo } from "../../.vitepress/theme/logos";
import { COMPANY } from "../../.vitepress/site";

/**
 * Three ways to spoil a logo, drawn so the reader recognises them, each on the logo's own ground.
 * They follow from the repo's own rule, the logo as delivered: never stretched, recoloured or
 * redrawn. TODO(design-repo): keep these three; add a don't only when the company's manual names
 * it, never one of our own.
 */
const logo = mainLogo();
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-3">
    <figure class="m-0 flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div
        class="flex h-28 items-center justify-center overflow-hidden bg-background px-6"
        :class="logo.ground"
      >
        <img
          alt=""
          class="h-8 w-auto"
          :src="logo.src"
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
      <div
        class="flex h-28 items-center justify-center overflow-hidden bg-background px-6"
        :class="logo.ground"
      >
        <img
          alt=""
          class="h-8 w-auto"
          :src="logo.src"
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
      <div
        class="flex h-28 items-center justify-center overflow-hidden bg-background px-6"
        :class="logo.ground"
      >
        <span
          aria-hidden="true"
          class="font-serif text-2xl text-primary italic"
        >{{ COMPANY }}</span>
      </div>
      <figcaption class="flex items-center gap-1.5 border-t border-border p-3 text-sm">
        <X
          aria-hidden="true"
          class="size-4 text-destructive"
        /> Redrawn: the name typed in another font
      </figcaption>
    </figure>
  </div>
</template>
