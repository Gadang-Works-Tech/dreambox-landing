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

// hover (mouse), keyboard focus, or tap (touch / pen) puts the headset on
function onPointerEnter(e: PointerEvent) {
  if (e.pointerType === 'mouse') vrOn.value = true
}

function onPointerLeave(e: PointerEvent) {
  if (e.pointerType === 'mouse') vrOn.value = false
}

function onClick(e: MouseEvent) {
  const type = (e as PointerEvent).pointerType
  if (type === 'touch' || type === 'pen') vrOn.value = !vrOn.value
}

function onFocus(e: FocusEvent) {
  if ((e.target as HTMLElement).matches(':focus-visible')) vrOn.value = true
}

</script>

<template>

</template>
