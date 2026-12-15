<script setup lang="ts">
interface Callout {
  lines: string[]
  description: string
}

const props = defineProps<{
  heading: string
  wordmark: { outline: string, solid: string }
  left: Callout
  right: Callout
  primaryCta: { label: string, to: string }
  secondaryCta: { label: string, to: string }
  status: { label: string, description: string }
  hints: { idle: string, touch: string, active: string }
  figure: { base: string, vr?: string, alt: string, width: number, height: number }
}>()
</script>

<template>

</template>
