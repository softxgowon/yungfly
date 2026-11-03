<script setup>
defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: 'Вы уверены?' },
  message: { type: String, default: '' },
  confirmLabel: { type: String, default: 'Да' },
  cancelLabel: { type: String, default: 'Отмена' }
})
const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-[80] flex items-center justify-center p-4">
    <div class="absolute inset-0 bg-black/70 backdrop-blur-sm" @click="emit('cancel')"></div>

    <div class="relative w-full max-w-sm bg-surface border-2 border-black rounded-2xl p-6 text-center">
      <h3 class="text-lg font-display font-semibold text-ink mb-2">{{ title }}</h3>
      <p v-if="message" class="text-sm text-ink-muted mb-6">{{ message }}</p>
      <div class="flex gap-3 mt-6">
        <button @click="emit('cancel')" class="btn-secondary flex-1 text-sm">{{ cancelLabel }}</button>
        <button @click="emit('confirm')" class="btn-primary flex-1 text-sm">{{ confirmLabel }}</button>
      </div>
    </div>
  </div>
</template>
