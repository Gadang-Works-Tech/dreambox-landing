<script setup lang="ts" >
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
</script>