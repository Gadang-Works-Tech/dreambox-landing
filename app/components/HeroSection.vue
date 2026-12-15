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

// calculate normalized scroll progress (0 to 1) and expose it to CSS as the `--p` custom property
function updateProgress() {
  if (!root.value) return

  // disable scroll-driven progress when the user prefers reduced motion
  const p = reducedMotion.value === 'reduce'
    ? 0
    : Math.min(1, Math.max(0, window.scrollY / window.innerHeight))

  root.value.style.setProperty('--p', p.toFixed(4))
}

// update scroll progress whenever the user scrolls or resizes the window
useEventListener('scroll', updateProgress, { passive: true })
useEventListener('resize', updateProgress, { passive: true })

// sync initial scroll position once page is rendered
onMounted(updateProgress)
// keep track of user's setting for motion and calls updateProgress for every changes
watch(reducedMotion, updateProgress)

</script>

<template>

</template>
