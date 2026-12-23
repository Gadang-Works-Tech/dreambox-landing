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

<template>
  <button
    type="button"
    :data-playing="playing ? '' : undefined"
    class="group relative block aspect-[1.9/1] w-full cursor-pointer overflow-hidden border border-brcyan bg-black text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brcyan"
    @click="toggle"
  >
    <video
      ref="video"
      :src="src"
      :poster="thumbnail"
      loop
      playsinline
      preload="metadata"
      class="absolute inset-0 size-full object-cover"
      @play="playing = true"
      @pause="playing = false"
      @timeupdate="onTimeUpdate"
    />

    <span class="absolute top-2.5 left-3 z-2 text-[10px] tracking-[.14em] text-neutral-200 uppercase [text-shadow:0_1px_6px_#000]">{{ hud }}</span>
  </button>
</template>
