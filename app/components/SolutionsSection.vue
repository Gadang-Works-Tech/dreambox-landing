<script setup lang="ts">
interface SolutionItem {
  video: string
  thumbnail?: string
  alt: string
  module: string
  title: string
  hud: string
  description: string
  points: string[]
}

defineProps<{
  eyebrow: string
  title: string
  items: SolutionItem[]
}>()

const rows = useTemplateRef<HTMLElement[]>('rows')
const reducedMotion = usePreferredReducedMotion()

// function to calculate offset between vertical center of each row & vertical center of viewport
function updateOffsets() {
  rows.value?.forEach((row) => {
    if (reducedMotion.value === 'reduce') {
      // no motion, so set offset to 0
      row.style.setProperty('--o', '0')
      return
    }
    // get element's current position relative to viewport
    const r = row.getBoundingClientRect()
    row.style.setProperty('--o', ((r.top + r.height / 2) - (window.innerHeight / 2)).toFixed(1))
  })
}

useEventListener('scroll', updateOffsets, { passive: true })
useEventListener('resize', updateOffsets, { passive: true })
onMounted(updateOffsets)
watch(reducedMotion, updateOffsets)
</script>

<template>
  <section
    id="work"
    class="scroll-mt-16 px-[3.7vw] py-30"
  >
    <SectionHeading
      heading-id="work-title"
      :eyebrow="eyebrow"
      :title="title"
    />

    <Motion
      v-for="(item, index) in items"
      :key="item.module"
      :initial="{ opacity: 0, y: 40 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :in-view-options="{ once: true, amount: 0.15 }"
      :transition="{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }"
      class="mb-32.5 last:mb-0 max-[860px]:mb-20"
    >
      <article
        ref="rows"
        style="--o: 0"
        class="grid grid-cols-[1.1fr_1fr] items-center gap-[7vw] max-[860px]:grid-cols-1 max-[860px]:gap-7"
      >
        <div
          class="translate-y-[calc(var(--o)*-.07px)] will-change-transform"
          :class="{ 'min-[861px]:order-2': index % 2 === 1 }"
        >
          <VideoPlayer
            :src="item.video"
            :thumbnail="item.thumbnail"
            :hud="item.hud"
            :alt="item.alt"
          />
        </div>

        <div class="translate-y-[calc(var(--o)*.05px)] will-change-transform">
          <p class="text-[11px] tracking-[.22em] text-primary uppercase">
            {{ item.module }}
          </p>
          <h3 class="mt-3.5 mb-4.5 font-display text-[clamp(40px,4.6vw,68px)] leading-none font-extrabold tracking-[.03em] uppercase">
            {{ item.title }}
          </h3>
          <p class="max-w-md text-[13px] leading-loose tracking-[.05em] text-toned">
            {{ item.description }}
          </p>
          <ul class="mt-4.5">
            <li
              v-for="point in item.points"
              :key="point"
              class="relative py-1.75 pl-6 text-[13px] tracking-[.05em] text-white before:absolute before:left-0 before:text-primary before:content-['—']"
            >
              {{ point }}
            </li>
          </ul>
        </div>
      </article>
    </Motion>
  </section>
</template>
