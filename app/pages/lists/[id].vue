<script setup lang="ts">
definePageMeta({ middleware: 'auth',
  validate: route => /^\d+$/.test(String(route.params.id)),
});

const route = useRoute();
const toast = useToast();

const { data: wishlist, error } = await useFetch(`/api/wishlists/${route.params.id}`);

if (error.value) {
  throw createError({ status: error.value.status, message: 'Wishlist not found', fatal: true });
}
useSeoMeta({ title: () => wishlist.value?.title });

const deleteOpen = ref(false);
const deleting = ref(false);

async function deleteWishlist() {
  deleting.value = true;
  try {
    await $fetch(`/api/wishlists/${route.params.id}`, { method: 'DELETE' });
    await navigateTo('/lists');
  }
  catch (error) {
    const message = (error as { data?: { message?: string } }).data?.message;
    toast.add({ title: message ?? 'Failed to delete the wishlist', color: 'error' });
  }
  finally {
    deleting.value = false;
  }
}
</script>

<template>
  <UContainer
    v-if="wishlist"
    class="py-10"
  >
    <UButton
      to="/lists"
      icon="i-lucide-arrow-left"
      label="My Wishlists"
      color="neutral"
      variant="link"
      class="mb-4 px-0"
    >
    </UButton>
    <h1 class="text-2xl font-semibold wrap-break-word">
      {{ wishlist.title }}
    </h1>
    <UButton
      icon="i-lucide-trash-2"
      label="Delete"
      color="error"
      variant="soft"
      @click="deleteOpen = true"
    ></UButton>
    <UModal
      v-model:open="deleteOpen"
      title="Delete wishlist?"
      description="The wishlist will be permanently deleted; it cannot be recovered."
      :ui="{ footer: 'justify-end' }"
    >
      <template #footer>
        <UButton
          label="Cancel"
          color="neutral"
          variant="outline"
          @click="deleteOpen = false"
        />
        <UButton
          label="Delete"
          color="error"
          :loading="deleting"
          @click="deleteWishlist"
        />
      </template>
    </UModal>
  </UContainer>
</template>
