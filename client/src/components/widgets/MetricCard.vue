<template>
  <div class="bg-gradient rounded-4 p-3 h-100" :style="{ background: gradient }">
    <div class="d-flex justify-content-between align-items-center mb-2 text-white">
      <div class="small text-uppercase fw-semibold opacity-75">{{ safeConfig.title }}</div>
      <i class="bi bi-activity"></i>
    </div>
    <div class="display-6 fw-semibold text-white">{{ safeConfig.value }}<span class="fs-6 ms-1">{{ safeConfig.unit }}</span></div>
    <div class="mt-2 text-white-50 small">环比 {{ safeConfig.trend }}%</div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ config?: Record<string, any> }>();

const safeConfig = computed(() => ({
  title: '指标',
  value: '-',
  unit: '',
  trend: 0,
  color: '#2e5ceb',
  ...(props.config || {}),
}));

const gradient = computed(() => {
  const color = safeConfig.value.color || '#2e5ceb';
  return `linear-gradient(135deg, ${color}, ${color}aa)`;
});
</script>
