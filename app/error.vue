<script setup lang="ts">
import type { NuxtError } from '#app';
import { en } from '@nuxt/ui/locale';

const props = defineProps<{ error: NuxtError }>();
const title = computed(() => props.error.status === 404 ? 'This page doesn\'t exist' : 'Something has broken');
useSeoMeta({ title });
</script>

<template>
  <UApp :locale="en">
    <NuxtLayout>
      <UContainer class="py-10">
        <UEmpty
          icon="i-lucide-gift"
          :title="title"
          :description="error.message"
          :actions="[{ label: 'Home', onClick: () => clearError({ redirect: '/' }) }]"
        ></UEmpty>
      </UContainer>
    </NuxtLayout>
  </UApp>
</template>
