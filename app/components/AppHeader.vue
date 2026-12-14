<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const items: NavigationMenuItem[] = [
  { label: 'Clients', to: '#clients' },
  { label: 'Solutions', to: '#solutions' },
  { label: 'Impact', to: '#stats' },
  { label: 'Contact', to: '#contact' }
]
</script>

<template>
  <UHeader
    mode="slideover"
    :ui="{
      root: 'fixed inset-x-0 top-0 z-30 border-white/35 bg-black backdrop-blur-none',
      container: 'max-w-none px-[3.7vw] sm:px-[3.7vw] lg:px-[3.7vw]',
      center: 'lg:flex',
      right: 'gap-3'
    }"
  >

    <template #left>
      <NuxtLink
        to="/"
        aria-label="DreamBox Vision, home"
        class="focus-visible:outline-2 focus-visible:outline-cyan"
      >
        <AppLogo />
      </NuxtLink>
    </template>

    <UNavigationMenu
      :items="items"
      variant="link"
      color="neutral"
      :ui="{
        list: 'gap-9',
        link: 'px-0 text-xs tracking-widest text-[#e6e6e6] uppercase hover:text-cyan before:hidden'
      }"
    />

    <template #right>
      <AppCtaButton to="#contact">
        Book a Demo
      </AppCtaButton>
    </template>

    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        color="neutral"
        :ui="{ link: 'text-xs tracking-widest uppercase' }"
      />
    </template>
  </UHeader>
</template>
