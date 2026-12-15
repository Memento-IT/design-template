<script setup lang="ts">
import { data as profile } from "../profile.data";

/** The company's main face, as the apps set it (the theme's `font-sans`), in its weights. */
const family = profile.faces.find(face => face.key === "sans")?.family ?? "";
</script>

<template>
  <div class="flex flex-col gap-4 font-sans sm:flex-row sm:items-end sm:justify-between">
    <div class="flex flex-col gap-1">
      <span
        aria-hidden="true"
        class="text-7xl leading-none font-semibold tracking-tight"
      >Aa</span>
      <span class="text-xs text-muted-foreground">{{ family }}</span>
    </div>
    <div class="flex min-w-0 flex-col gap-1 text-sm">
      <span class="font-normal">Regular 400 · The quick brown fox jumps over the lazy dog</span>
      <span class="font-medium">Medium 500 · The quick brown fox jumps over the lazy dog</span>
      <span class="font-semibold">Semibold 600 · The quick brown fox jumps over the lazy dog</span>
      <span class="text-muted-foreground">ÆØÅ æøå 0123456789 «» – €</span>
    </div>
  </div>
</template>
