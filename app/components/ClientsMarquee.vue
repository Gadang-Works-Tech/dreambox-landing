<script setup lang="ts">
interface ClientItem {
    name: string
    logo?: string // can be added later to index.yml
}

defineProps<{
    title: string
    items: ClientItem[]
}>()

const marquee = useTemplateRef('marquee')
const reducedMotion = usePreferredReducedMotion()

// tracks the browser's scroll position
const { y } = useWindowScroll()

// stores the previous scroll position
let lastY = 0

// stores the current marquee animation speed. (1 = normal, 2 = 2x fast, -1 = reverse & normal)
let rate = 1

// retrieves all animations associated with the marquee
function animations() {
    return unrefElement(marquee)?.getAnimations({ subtree: true }) ?? []
}

// continuous running animation loop
const { pause, resume } = useRafFn(() => {

    // calculates the scroll movement 
    const dy = y.value - lastY
    
    lastY = y.value

    // calculates the new animation speed
    rate += ((1 + Math.min(8, Math.max(-6, dy * 0.25))) - rate) * 0.12

    // changes the playback speed of each animation.
    animations().forEach((a: Animation) => {
        a.playbackRate = rate
    })

}, { immediate: false })

onMounted(() => {
    lastY = window.scrollY
    animations().forEach((a: Animation) => {
        a.currentTime = 1_000_000

    })

    // starts the animation loop only if reduced motion is not enabled.
    if (reducedMotion.value !== 'reduce') resume()

})

// watches for changes in the user's reduced-motion preference
watch(reducedMotion, (value) => {
    if (value === 'reduce') pause() 
    else resume()

})
</script>
