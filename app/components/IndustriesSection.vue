<script setup lang="ts">
interface IndustryItem {
  title: string
  description: string
  image?: string
}

const props = defineProps<{
  eyebrow: string
  title: string
  items: IndustryItem[]
}>()

const cards = useTemplateRef<HTMLElement[]>('cards')
const activeIndex = ref(0)

// update activeindex value everytime a card intercepts to the rootmargin (center) area
useIntersectionObserver(cards, (entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      activeIndex.value = Number((entry.target as HTMLElement).dataset.index)
    }
  })
}, { rootMargin: '0px -49% 0px -49%' }) 
</script>

<template>
  <section
    id="industries"
    class="industries-section"
  >
    <div class="industries-pin">
      <div class="px-[3.7vw]">
        <SectionHeading
          heading-id="industries-title"
          :eyebrow="eyebrow"
          :title="title"
          size="md"
        />
      </div>
      
      <ul class="industries-cards">
        <li
          v-for="(item, index) in items"
          :key="item.title"
          class="contents"
        >
          <article
            ref="cards"
            :data-index="index"
            :data-active="index === activeIndex ? '' : undefined"
            class="group relative flex h-[min(19vw,230px)] min-h-47.5 flex-[0_0_min(33vw,470px)] flex-col justify-end overflow-hidden border border-primary bg-black px-6.5 py-5.5 transition duration-400 hover:-translate-y-1.5 hover:border-brcyan data-active:border-brcyan max-[860px]:h-50 max-[860px]:flex-[0_0_78vw]"
          >
            <template v-if="item.image">
              <img
                :src="item.image"
                alt=""
                loading="lazy"
                class="absolute inset-0 size-full object-cover opacity-30 transition-opacity duration-400 group-hover:opacity-50 group-data-active:opacity-50"
              >
              <span
                class="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent"
              />
            </template>

            <span
              class="absolute top-2.5 right-5.5 z-1 font-display text-[64px] font-extrabold text-neutral-300"
            >{{ String(index + 1).padStart(2, '0') }}</span>
            <h3 class="relative z-1 mb-2 font-display text-[26px] font-extrabold tracking-[.06em] uppercase">
              {{ item.title }}
            </h3>
            <p class="relative z-1 text-[11px] leading-[1.9] tracking-[.05em] text-toned">
              {{ item.description }}
            </p>
          </article>
        </li>
      </ul>

      <div
        class="relative mx-[3.7vw] h-px bg-white/55"
      >
        <i class="industries-bar absolute top-[-1px] left-0 h-[3px] w-full origin-left bg-brcyan" />
      </div>
    </div>
  </section>
</template>
