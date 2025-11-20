<template>
  <div class="bg-light rounded-3 p-3 h-100" :class="alignment">
    <p class="mb-0">{{ safeConfig.content }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ config?: { content?: string; align?: string } }>();

const alignment = computed(() => {
  if (props.config?.align === 'center') return 'text-center';
  if (props.config?.align === 'right') return 'text-end';
  return '';
});

const safeConfig = computed(() => ({
  content: '',
  align: 'left',
  ...(props.config || {}),
}));
</script>
