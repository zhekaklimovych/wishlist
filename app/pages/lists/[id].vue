<script setup lang="ts">
definePageMeta({ middleware: 'auth',
  validate: route => /^\d+$/.test(String(route.params.id)),
});

const route = useRoute();
const toast = useToast();
const apiUrl = `/api/wishlists/${route.params.id}` as const;

const { data: wishlist, error, refresh } = await useFetch(apiUrl);

if (error.value) {
  throw createError({ status: error.value.status, message: 'Wishlist not found', fatal: true });
}
useSeoMeta({ title: () => wishlist.value?.title });

const deleteOpen = ref(false);
const deleting = ref(false);

async function deleteWishlist() {
  deleting.value = true;
  try {
    await $fetch(apiUrl, { method: 'DELETE' });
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

type WishlistGift = NonNullable<typeof wishlist.value>['gifts'][number];

function storeName(url: string) {
  return new URL(url).hostname.replace(/^www\./, '');
}
const giftFormOpen = ref(false);
const editedGift = ref<WishlistGift>();

function openGiftForm(gift?: WishlistGift) {
  editedGift.value = gift;
  giftFormOpen.value = true;
}

async function saveGift(gift: GiftFormState) {
  try {
    if (editedGift.value) {
      await $fetch(`${apiUrl}/gifts/${editedGift.value.id}`, { method: 'PATCH', body: gift });
    }
    else {
      await $fetch(`${apiUrl}/gifts`, { method: 'POST', body: gift });
    }
    giftFormOpen.value = false;
    await refresh();
  }
  catch (error) {
    const message = (error as { data?: { message?: string } }).data?.message;
    toast.add({ title: message ?? 'Failed to save the gift', color: 'error' });
  }
}

const giftToDelete = ref<WishlistGift>();
const giftDeleteOpen = computed({
  get: () => Boolean(giftToDelete.value),
  set: (open) => {
    if (!open) giftToDelete.value = undefined;
  } });

async function deleteGift() {
  if (!giftDeleteOpen.value) return;
  deleting.value = true;
  try {
    await $fetch(`${apiUrl}/gifts/${giftToDelete.value?.id}`, { method: 'DELETE' });
    await refresh();
  }
  catch (error) {
    const message = (error as { data?: { message?: string } }).data?.message;
    toast.add({ title: message ?? 'Failed to delete the gift', color: 'error' });
  }
  finally {
    deleting.value = false;
    giftToDelete.value = undefined;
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
    <div class="flex gap-2">
      <UButton
        icon="i-lucide-plus"
        label="Add gift"
        @click="openGiftForm()"
      ></UButton>
      <UButton
        icon="i-lucide-trash-2"
        label="Delete"
        color="error"
        variant="soft"
        @click="deleteOpen = true"
      ></UButton>
    </div>
    <UEmpty
      v-if="!wishlist.gifts.length"
      class="mt-8"
      icon="i-lucide-gift"
      title="Gifts is empty"
      description="Add your first gift"
    ></UEmpty>
    <ul
      v-else
      class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      <li
        v-for="gift in wishlist.gifts"
        :key="gift.id"
      >
        <UCard
          class="h-full"
          :ui="{ root: 'flex flex-col', body: 'flex flex-1 flex-col gap-2' }"
        >
          <p class="font-medium wrap-break-word">
            {{ gift.title }}
          </p>
          <p
            v-if="gift.price"
            class="text-xl font-bold"
          >
            {{ formatPrice(gift.price) }}
          </p>
          <p
            v-if="gift.note"
            class="text-sm text-muted wrap-break-word whitespace-pre-line"
          >
            {{ gift.note }}
          </p>
          <UButton
            v-if="gift.url"
            :to="gift.url"
            target="_blank"
            rel="noopener noreferrer"
            :label="storeName(gift.url)"
            trailing-icon="i-lucide-external-link"
            color="neutral"
            variant="soft"
            size="sm"
            class="self-start"
          >
          </UButton>
          <div class="mt-auto flex justify-end gap-1 pt-2">
            <UButton
              icon="i-lucide-pencil"
              color="neutral"
              variant="ghost"
              aria-label="Edit"
              @click="openGiftForm(gift)"
            >
            </UButton>
            <UButton
              icon="i-lucide-trash-2"
              color="error"
              variant="ghost"
              aria-label="Delete"
              @click="giftToDelete = gift"
            >
            </UButton>
          </div>
        </UCard>
      </li>
    </ul>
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
    <UModal
      v-model:open="giftFormOpen"
      :title="editedGift ? 'Edit gift': 'New gift'"
    >
      <template #body>
        <GiftForm
          :gift="editedGift"
          @submit="saveGift"
        >
        </GiftForm>
      </template>
    </UModal>
    <UModal
      v-model:open="giftDeleteOpen"
      title="Delete gift?"
      :description="`The ${giftToDelete?.title ?? ''} will be permanently deleted; it cannot be recovered.`"
      :ui="{ footer: 'justify-end' }"
    >
      <template #footer>
        <UButton
          label="Cancel"
          color="neutral"
          variant="outline"
          @click="giftDeleteOpen = false"
        />
        <UButton
          label="Delete"
          color="error"
          :loading="deleting"
          @click="deleteGift"
        />
      </template>
    </UModal>
  </UContainer>
</template>
