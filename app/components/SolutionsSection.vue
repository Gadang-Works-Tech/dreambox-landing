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
</script>
