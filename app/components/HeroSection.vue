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

const root = useTemplateRef<HTMLElement>('root')
const vrOn = ref(false)
// check if device is able to hover
const isTouch = useMediaQuery('(hover: none)')
const reducedMotion = usePreferredReducedMotion()

// checks if vr mode is active or not, else print out instruction to hover or touch
const hint = computed(() => {
  if (vrOn.value) return props.hints.active
  return isTouch.value ? props.hints.touch : props.hints.idle
})

</script>

<template>

</template>
