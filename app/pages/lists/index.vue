<script setup lang="ts">
definePageMeta({ middleware: 'auth' });
useSeoMeta({ title: 'My Wishlists' });

const { user } = useUserSession();
</script>

<template>
  <UContainer>
    <h1 class="text-2xl font-semibold">
      My Wishlists
    </h1>
    <p class="mt-1 text-muted">
      Hello, {{ user?.name }}
    </p>
    <UEmpty
      class="mt-8"
      icon="i-lucide-gift"
      title="It's empty here for now."
      description="Your wishlists will appear here soon."
    />
  </UContainer>
</template>
