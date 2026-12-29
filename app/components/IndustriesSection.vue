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
