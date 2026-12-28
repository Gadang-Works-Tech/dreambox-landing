<script setup lang="ts">
defineProps<{
  src: string
  thumbnail?: string
  hud: string
  alt: string
}>()

const video = useTemplateRef<HTMLVideoElement>('video')
const playing = ref(false)
const progress = ref(0) // tracks video progress 0..1
const failed = ref(false)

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

// check onmounted if the video can be loaded, and set failed to true if not
onMounted(() => {
  const videoElement = video.value
  // networkState 3 = NETWORK_NO_SOURCE: nothing usable was found to load
  if (videoElement?.error || videoElement?.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
    failed.value = true
  }
})

// pause video when less than 20% of video element is visible
useIntersectionObserver(video, ([entry]) => {
  if (entry && !entry.isIntersecting) video.value?.pause()
}, { threshold: 0.2 })
</script>

<template>
  <button
    type="button"
    :data-playing="playing ? '' : undefined"
    :data-error="failed ? '' : undefined"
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
      @error="failed = true"
    >
      <!-- shown only by browsers that can't play video at all -->
      {{ alt }}
    </video>

    <span class="absolute top-2.5 left-3 z-2 text-[10px] tracking-[.14em] text-neutral-200 uppercase [text-shadow:0_1px_6px_#000]">{{ hud }}</span>

    <!-- hide play button when video is playing -->
    <span
      class="absolute inset-0 grid place-items-center bg-linear-to-b from-transparent to-black/65 transition duration-300 group-data-playing:pointer-events-none group-data-playing:opacity-0 group-data-error:hidden"
    >
      <span class="grid size-[70px] place-items-center rounded-full border border-brcyan bg-brcyan/10 transition duration-200 group-hover:bg-brcyan group-hover:shadow-[0_0_40px_#00ffff88]">
        <span class="ml-1.25 border-y-[9px] border-l-[15px] border-y-transparent border-l-white group-hover:border-l-black" />
      </span>
    </span>

    <!-- playback progress bar at the bottom -->
    <span
      class="absolute bottom-0 left-0 z-2 h-[3px] w-full origin-left bg-brcyan"
      :style="{ transform: `scaleX(${progress})` }"
    />

    <!-- fallback shown to everyone when the video file is missing or broken -->
    <span
      class="absolute inset-0 z-3 hidden place-content-center gap-2 bg-black/85 px-6 text-center group-data-error:grid"
    >
      <span class="text-[11px] tracking-[.22em] text-primary uppercase">Video unavailable</span>
      <span class="text-xs leading-relaxed text-toned">{{ alt }}</span>
    </span>
  </button>
</template>
