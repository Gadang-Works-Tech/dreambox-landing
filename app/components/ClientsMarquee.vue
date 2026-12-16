<script setup lang="ts">
interface ClientItem {
  name: string
  logo?: string // can be added later to index.yml
}

defineProps<{
  title: string
  items: ClientItem[]
}>()

</script>