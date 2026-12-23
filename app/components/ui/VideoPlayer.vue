<script setup lang="ts">
const props = defineProps<{
  src: string
  thumbnail?: string
  hud: string
}>()

const video = useTemplateRef<HTMLVideoElement>('video')
const playing = ref(false)
const progress = ref(0) // tracks video progress 0..1

function toggle() {
  const videoElement = video.value
  if (!videoElement) return
  if (videoElement.paused) {
    videoElement.play().catch((error) => {
      console.warn('Video playback was prevented:', error)
    })
  } else {
    videoElement.pause()
  }
}

// calculate percentage of video play progress
function onTimeUpdate() {
  const videoElement = video.value
  if (videoElement?.duration) progress.value = videoElement.currentTime / videoElement.duration
}

// pause video when less than 20% of video element is visible 
useIntersectionObserver(video, ([entry]) => {
  if (entry && !entry.isIntersecting) video.value?.pause()
}, { threshold: 0.2 })
</script>
