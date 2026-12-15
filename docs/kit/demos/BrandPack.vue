<script setup lang="ts">
import { data as profile } from "../../profile/profile.data";

/**
 * A FilmStudio brand pack's `studio.theme`: the profile's three values as they are, read from
 * profil/tokens.json so the snippet never drifts from it. Drawn as the page's code blocks are.
 */
const { hue, chroma, primary } = profile.brand;
const json = JSON.stringify({ studio: { theme: { hue, chroma, primary } } }, null, 2);
</script>

<template>
  <div class="language-json">
    <button
      class="copy"
      title="Copy Code"
      type="button"
    />
    <span class="lang">json</span>
    <!-- Focusable, as Shiki makes the page's other code blocks: it scrolls sideways on a phone. -->
    <pre tabindex="0"><code>{{ json }}</code></pre>
  </div>
</template>
