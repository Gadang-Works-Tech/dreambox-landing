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

</script>
