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
