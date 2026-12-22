<script setup lang="ts">
const props = withDefaults(defineProps<{
  eyebrow: string
  title: string
  size?: 'lg' | 'md'
  headingId?: string
}>(), {
  size: 'lg'
})
</script>
