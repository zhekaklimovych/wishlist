<script setup lang="ts">
useSeoMeta({ title: 'My Wishlists' })
</script>

<template>
  <UContainer>
    <h1 class="text-2xl font-semibold">
      My Wishlists
    </h1>
    <UEmpty
      class="mt-8"
      icon="i-lucide-gift"
      title="It's empty here for now."
      description="Your wishlists will appear here soon."
    />
  </UContainer>
</template>
