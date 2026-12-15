<script setup lang="ts">
import tokens from "../../../profil/tokens.json";
import { logoUrl } from "../../.vitepress/theme/logos";
import { COMPANY } from "../../.vitepress/site";

const logo = logoUrl(tokens.logo.site.light);
</script>

<template>
  <div class="light flex justify-center rounded-lg bg-background py-6">
    <!-- The dashed box is the clear space, as profil/tokens.json `logo.clearSpace` says it.
         TODO(design-repo): Example's is a quarter of the logo's height: h-12 is 48px, so 12px
         (p-3); set the padding to the company's. -->
    <div class="rounded-sm border border-dashed border-primary p-3">
      <img
        :alt="`${COMPANY} logo with its clear space marked around it`"
        class="block h-12 w-auto"
        :src="logo"
      >
    </div>
  </div>
</template>
