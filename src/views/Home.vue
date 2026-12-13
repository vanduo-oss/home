<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { VdCard } from "@vanduo-oss/vd3";
import CopyCommandPill from "@/components/CopyCommandPill.vue";
import VanduoCornerBadge from "@/components/VanduoCornerBadge.vue";
import Vd3Wordmark from "@/components/Vd3Wordmark.vue";

/** Morph-fade background sequence (vd3 decorative surfaces). */
const SURFACES = [
  "noise",
  "grid",
  "phi-radial",
  "spiral",
  "stripe",
  "vortex",
] as const;

const activeSurface = ref<(typeof SURFACES)[number]>("noise");
let cycleTimer: number | undefined;

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  cycleTimer = window.setInterval(() => {
    const i = SURFACES.indexOf(activeSurface.value);
    activeSurface.value = SURFACES[(i + 1) % SURFACES.length];
  }, 4000);
});

onBeforeUnmount(() => {
  if (cycleTimer !== undefined) window.clearInterval(cycleTimer);
});

const swatches = [
  { name: "--vd-fib-teal-4", varName: "var(--vd-fib-teal-4)" },
  { name: "--vd-fib-cyan-4", varName: "var(--vd-fib-cyan-4)" },
  { name: "--vd-fib-blue-4", varName: "var(--vd-fib-blue-4)" },
  { name: "--vd-bg-primary", varName: "var(--vd-bg-primary)" },
] as const;

const ecosystem = [
  { label: "@vanduo-oss/vd3", href: "https://vd3.vanduo.dev/" },
  {
    label: "vd3-charts",
    href: "https://github.com/vanduo-oss/vd3-charts",
  },
  {
    label: "vd3-flowchart",
    href: "https://github.com/vanduo-oss/vd3-flowchart",
  },
] as const;
</script>

<template>
  <div class="pv-shell pv-shell-split" :data-surface="activeSurface">
    <div class="pv-bg-layer" aria-hidden="true">
      <div
        v-for="s in SURFACES"
        :key="s"
        class="pv-bg-surface"
        :class="[`vd-surface-${s}`, { 'pv-bg-active': s === activeSurface }]"
      ></div>
    </div>
    <div class="pv-horizon-lines" aria-hidden="true"></div>

    <main class="pv-split-grid">
      <section class="pv-split-left" aria-labelledby="split-heading">
        <Vd3Wordmark :width="300" :height="115" class="pv-split-lockup" />

        <h1 id="split-heading" class="pv-split-title">
          <span class="sr-only">VD3 UI — </span>vue 3 design system and
          component library
        </h1>

        <p class="pv-split-copy">
          <strong>Tokens, glass, and Vue&nbsp;3 primitives.</strong> Typed
          <code>Vd*</code> components, composables, and <code>--vd-*</code> CSS
          tokens — with <code>vue</code> as its sole peer dependency.
        </p>

        <div class="pv-actions">
          <a
            class="pv-cta-primary"
            href="https://vd3.vanduo.dev/"
            rel="noopener"
          >
            <span>VD3 UI Documentation</span>
            <span class="pv-cta-arrow" aria-hidden="true">↗</span>
          </a>
          <a
            class="pv-cta-secondary"
            href="https://github.com/vanduo-oss/vd3"
            rel="noopener"
          >
            Source on GitHub
          </a>
        </div>
      </section>

      <div class="pv-sunset-banner" role="status">
        <p>
          🌅
          <strong
            >vd3 is in its final maintenance period and will be archived on 31
            January 2027.</strong
          >
          vanduo-oss cannot continue maintaining it due to lack of time
          resources — no new features, critical fixes only. Takeover inquiries:
          see the
          <a href="https://github.com/vanduo-oss/vd3/issues/44"
            >pinned issue on GitHub</a
          >.
        </p>
      </div>

      <section class="pv-split-right" aria-label="VD3 UI quick specification">
        <VdCard glass class="pv-spec-deck">
          <template #header>
            <div class="pv-console-head">
              <span class="pv-console-label">SPEC DECK // VUE 3</span>
              <span class="pv-spec-tag">PEER: vue</span>
            </div>
          </template>

          <div class="pv-spec-body">
            <div class="pv-spec-block">
              <span class="pv-spec-kicker">Install Core</span>
              <CopyCommandPill command="pnpm add @vanduo-oss/vd3" />
            </div>

            <div class="pv-spec-block">
              <span class="pv-spec-kicker">Theme Tokens (--vd-*)</span>
              <div class="pv-swatch-row">
                <div
                  v-for="swatch in swatches"
                  :key="swatch.name"
                  class="pv-swatch"
                >
                  <span
                    class="pv-swatch-dot"
                    :style="{ background: swatch.varName }"
                    aria-hidden="true"
                  ></span>
                  <code class="pv-swatch-name">{{ swatch.name }}</code>
                </div>
              </div>
            </div>

            <div class="pv-spec-block">
              <span class="pv-spec-kicker">Lineup</span>
              <div class="pv-lineup-links">
                <a
                  v-for="pkg in ecosystem"
                  :key="pkg.label"
                  :href="pkg.href"
                  rel="noopener"
                  class="pv-lineup-chip"
                >
                  <span>{{ pkg.label }}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </VdCard>
      </section>
    </main>

    <VanduoCornerBadge corner="bottom-right" variant="pill" />
  </div>
</template>

<style scoped>
.pv-sunset-banner {
  position: relative;
  z-index: 1;
  grid-column: 1 / -1;
  background: var(--vd-bg-secondary, #f5f5f5);
  color: var(--pv-fg);
  border: 1px solid var(--vd-border-color, #ddd);
  border-radius: 12px;
  padding: 0.75rem 1rem;
  text-align: center;
  font-size: 0.875rem;
  line-height: 1.45;
}
@media (width > 820px) {
  .pv-split-left {
    grid-column: 1;
    grid-row: 1;
  }
  .pv-split-right {
    grid-column: 2;
    grid-row: 1;
  }
  .pv-sunset-banner {
    grid-row: 2;
  }
}
.pv-sunset-banner p {
  margin: 0;
}
.pv-sunset-banner a {
  text-decoration: underline;
}
</style>
