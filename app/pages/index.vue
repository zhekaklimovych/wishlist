<script setup lang="ts">
const { loggedIn } = useUserSession();

const links = computed(() => [
  loggedIn.value
    ? { label: 'My Wishlists', to: '/lists', icon: 'i-lucide-list' }
    : { label: 'Login via GitHub', to: '/auth/github', external: true, icon: 'i-simple-icons-github' },
]);
</script>

<template>
  <UPageHero
    title="A wishlist without spoiled surprises"
    description="Add your gifts to a wishlist and share the link. Your friends can reserve gifts, while you won't know who picked what."
    :links="links"
  />
</template>
