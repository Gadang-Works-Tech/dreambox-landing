<script setup lang="ts">
defineProps<{
  to: string
}>()
</script>

<template>
  <UButton
    :to="to"
    color="primary"
    variant="outline"
    class="rounded-none border border-primary px-4.5 py-2.5 text-[11px] font-bold tracking-[.14em] text-white uppercase ring-0 hover:border-cyan hover:bg-cyan/10 hover:shadow-cyan focus-visible:border-cyan focus-visible:outline-cyan"
  >
    <slot />
  </UButton>
</template>