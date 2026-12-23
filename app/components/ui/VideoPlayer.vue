<script setup lang="ts">
const props = defineProps<{
  src: string
  thumbnail?: string
  hud: string
}>()

const video = useTemplateRef<HTMLVideoElement>('video')
const playing = ref(false)
const progress = ref(0) // tracks video progress 0..1
</script>
