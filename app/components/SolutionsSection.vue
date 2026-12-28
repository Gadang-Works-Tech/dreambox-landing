<script setup lang="ts">
interface SolutionItem {
  video: string
  thumbnail?: string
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
