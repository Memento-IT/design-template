<script setup lang="ts">
import { mainLogo } from "../../.vitepress/theme/logos";
import { COMPANY } from "../../.vitepress/site";

/** The logo on its own ground, with the clear space the profile gives drawn around it. */
const logo = mainLogo();
</script>

<template>
  <div
    class="flex justify-center rounded-lg bg-background py-6"
    :class="logo.ground"
  >
    <!-- The dashed box is the clear space, as profil/tokens.json `logo.clearSpace` says it (the
         page shows this only when the profile has one).
         TODO(design-repo): Example's is a quarter of the logo's height: h-12 is 48px, so 12px
         (p-3); set the padding to the company's. -->
    <div class="rounded-sm border border-dashed border-primary p-3">
      <img
        :alt="`${COMPANY} logo with its clear space marked around it`"
        class="block h-12 w-auto"
        :src="logo.src"
      >
    </div>
  </div>
</template>
