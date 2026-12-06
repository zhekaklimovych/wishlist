<script setup lang="ts">
type Props = {
  gift?: Gift;
};
const props = defineProps<Props>();
const emit = defineEmits<{
  submit: [gift: GiftFormState];
}>();

const state = reactive<GiftFormState>({
  title: props.gift?.title ?? '',
  url: props.gift?.url ?? '',
  price: props.gift?.price ?? null,
  note: props.gift?.note ?? '',
});

const priceText = ref(state.price?.toString() ?? '');

function onPriceInput(event: Event) {
  const input = event.target as HTMLInputElement;
  const digits = input.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 8);
  input.value = digits;
  priceText.value = digits;
  state.price = digits ? Number(digits) : null;
}

function onSubmit() {
  emit('submit', { ...state });
}
</script>

<template>
  <UForm
    :schema="giftSchema"
    :state="state"
    class="space-y-4"
    @submit="onSubmit"
  >
    <UFormField
      label="Name"
      name="title"
      required
    >
      <UInput
        v-model="state.title"
        class="w-full"
        autofocus
      >
      </UInput>
    </UFormField>
    <UFormField
      label="Product link"
      name="url"
    >
      <UInput
        v-model="state.url"
        type="url"
        placeholder="https://..."
        class="w-full"
      >
      </UInput>
    </UFormField>
    <UFormField
      label="Price, £"
      name="price"
    >
      <UInput
        :model-value="priceText"
        inputmode="numeric"
        autocomplete="off"
        placeholder="For example, 2990"
        class="w-full"
        @input="onPriceInput"
      >
      </UInput>
    </UFormField>
    <UFormField
      label="Note"
      name="note"
    >
      <UTextarea
        v-model="state.note"
        placeholder="Size, color, where to buy"
        class="w-full"
      >
      </UTextarea>
    </UFormField>
    <UButton
      type="submit"
      label="Save"
      block
    >
    </UButton>
  </UForm>
</template>
