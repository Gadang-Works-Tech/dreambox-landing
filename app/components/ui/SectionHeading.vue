<script setup lang="ts">
const props = withDefaults(defineProps<{
  eyebrow: string
  title: string
  size?: 'lg' | 'md'
  headingId?: string
}>(), {
  size: 'lg'
})

const root = useTemplateRef<HTMLElement>('root')
const visible = ref(false)
const words = computed(() => props.title.trim().split(' '))

const { stop } = useIntersectionObserver(root, ([entry]) => {
    // check if root dom elements are intersecting with the viewport
    if (entry?.isIntersecting) {
        visible.value = true
        // stop once animation has triggered
        stop()
    }
}, { threshold: 0.15 }) // triggered when at least 15% of element is visible 
</script>

<template>
  <div
    ref="root"
    class="group"
    :data-on="visible ? '' : undefined"
  >
    <p class="mb-4 translate-y-10 text-[11px] tracking-[.24em] text-primary uppercase opacity-0 transition duration-900 ease-[cubic-bezier(.2,.7,.2,1)] group-data-on:translate-y-0 group-data-on:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100">
      {{ eyebrow }}
    </p>
    <h2
      :id="headingId" 
      class="font-display leading-[.98] font-extrabold tracking-[.05em] uppercase"
      :class="size === 'lg'
        ? 'mb-14 text-[clamp(44px,6.4vw,96px)]'
        : 'text-[clamp(40px,5.2vw,80px)]'"
    >
      <template
        v-for="(word, i) in words"
        :key="i"
      >
        <span class="inline-block overflow-hidden pb-[.06em] align-top"><span
          class="inline-block translate-y-[110%] transition-transform duration-900 ease-[cubic-bezier(.2,.7,.2,1)] [transition-delay:calc(var(--i)*70ms)] group-data-on:translate-y-0 motion-reduce:translate-y-0"
          :style="{ '--i': i }"
        >{{ word }}</span></span>{{ ' ' }}
      </template>
    </h2>
  </div>
</template>

