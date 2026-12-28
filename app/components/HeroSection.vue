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
  <section
    id="hero"
    ref="root"
    aria-labelledby="hero-heading"
    :data-vr="vrOn ? '' : undefined"
    style="--p: 0"
    class="group relative isolate h-svh overflow-hidden [--wm:min(27vw,48vh)]"
  >
    <h1
      id="hero-heading"
      class="sr-only"
    >
      {{ heading }}
    </h1>

    <!-- Glow -->
    <div
      aria-hidden="true"
      class="absolute top-[56%] left-1/2 -z-20 size-[62vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#e11d2e55,transparent_65%)] opacity-60 blur-[30px] transition duration-700 group-data-vr:scale-125 group-data-vr:bg-[radial-gradient(circle,#e11d2e66,#00ffff2b_48%,transparent_68%)] group-data-vr:opacity-100"
    />

    <!-- DREAM / BOX wordmark -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute top-[56%] left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 font-display text-[length:var(--wm)] leading-[.8] font-black whitespace-nowrap select-none"
    >
      <!-- includes group-data-vr to check the vr mode is active or not for text glowing effect -->
      <!-- --p reads scrolling progress and text slides to left/right the text as user scroll down -->
      <span
        class="inline-block translate-x-[calc(var(--p)*-30vw)] text-transparent will-change-transform [-webkit-text-stroke:1.5px_#fff] [filter:drop-shadow(0_0_6px_#ffffff66)] transition-[filter] duration-500 group-data-vr:[filter:drop-shadow(0_0_4px_#ffffffe6)_drop-shadow(0_0_22px_#00ffff88)]"
      >
        {{ wordmark.outline }}
      </span>

      <span
        class="inline-block translate-x-[calc(var(--p)*30vw)] text-brand will-change-transform transition-[color,text-shadow] duration-500 group-data-vr:text-white group-data-vr:[text-shadow:0_0_12px_#fff,0_0_40px_#00ffffcc,0_0_90px_#00ffff80]"
      >
        {{ wordmark.solid }}
      </span>
    </div>

    <!-- Left / right call-outs -->
    <div class="pointer-events-none absolute inset-x-[3.7vw] top-[65px] bottom-[calc(44%+var(--wm)*.3+2vh)] z-3 flex items-end justify-between gap-6">
      <div class="hero-fade max-w-[280px] max-[860px]:max-w-[44vw]">
        <p class="text-sm leading-normal font-bold tracking-[.04em] uppercase max-[860px]:text-xs">
          <template
            v-for="(line, i) in left.lines"
            :key="line"
          >
            <br v-if="i">{{ line }}
          </template>
        </p>
        <p class="mt-2 text-sm leading-[1.7] text-toned max-[860px]:text-xs">
          {{ left.description }}
        </p>
      </div>

      <div class="hero-fade max-w-[280px] text-right max-[860px]:max-w-[44vw]">
        <p class="text-sm leading-normal font-bold tracking-[.04em] uppercase max-[860px]:text-xs">
          <template
            v-for="(line, i) in right.lines"
            :key="line"
          >
            <br v-if="i">{{ line }}
          </template>
        </p>
        <p class="mt-2 text-sm leading-[1.7] text-toned max-[860px]:text-xs">
          {{ right.description }}
        </p>
      </div>
    </div>

    <!-- Person: hover / focus / tap reveals the VR version. -->
    <div
      role="button"
      tabindex="0"
      :aria-pressed="vrOn"
      aria-label="Reveal the VR headset"
      class="absolute bottom-[-3vh] left-1/2 z-1 w-[min(40vw,58vh)] -translate-x-1/2 translate-y-[calc(var(--p)*-10vh)] scale-[calc(1+var(--p)*.2)] cursor-pointer outline-none max-[860px]:w-[min(64vw,540px)]"
      @pointerenter="onPointerEnter"
      @pointerleave="onPointerLeave"
      @click="onClick"
      @focus="onFocus"
      @blur="vrOn = false"
    >
      <div class="relative drop-shadow-[0_30px_60px_#000]">
        <img
          :src="figure.base"
          alt=""
          :width="figure.width"
          :height="figure.height"
          fetchpriority="high"
          decoding="async"
          class="block h-auto w-full"
        >
        <img
          v-if="figure.vr"
          :src="figure.vr"
          :alt="figure.alt"
          aria-hidden="true"
          :width="figure.width"
          :height="figure.height"
          decoding="async"
          class="absolute inset-0 size-full [clip-path:inset(0_0_100%_0)] transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-data-vr:[clip-path:inset(0)]"
        >
      </div>

      <!-- cyan scan line that sweeps down when the headset goes on -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-x-[-5%] top-0 h-0.5 bg-linear-to-r from-transparent via-brcyan to-transparent opacity-0 shadow-[0_0_18px_var(--color-brcyan)] group-data-vr:animate-sweep"
      />
    </div>

    <!-- CTA button and nav -->
    <div class="absolute bottom-[5vh] left-[3.7vw] z-3 hero-fade">
      <AppCtaButton :to="primaryCta.to">
        {{ primaryCta.label }}
      </AppCtaButton>
      <NuxtLink
        :to="secondaryCta.to"
        class="mt-3.5 block text-xs text-neutral-300 transition-colors duration-200 hover:text-brcyan focus-visible:text-brcyan focus-visible:outline-none"
      >
        {{ secondaryCta.label }}
      </NuxtLink>
    </div>

    <div class="absolute right-[3.7vw] bottom-[5vh] z-3 hero-fade text-[11px] leading-[1.9] tracking-[.14em] text-toned uppercase">
      <i class="mb-1 block size-1.5 animate-blink rounded-full bg-primary group-data-vr:bg-brcyan motion-reduce:animate-none" />
      <b class="block font-medium text-white">{{ status.label }}</b>
      {{ status.description }}
    </div>

    <p
      aria-live="polite"
      class="pointer-events-none absolute bottom-[5vh] left-1/2 z-3 hero-fade -translate-x-1/2 text-[11px] tracking-[.3em] whitespace-nowrap text-white/55 uppercase max-[860px]:bottom-[calc(5vh+96px)]"
    >
      {{ hint }}
    </p>
  </section>
</template>
