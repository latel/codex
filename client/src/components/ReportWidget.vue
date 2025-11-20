<template>
  <div class="h-100">
    <div class="d-flex justify-content-between align-items-center mb-2">
      <div class="fw-semibold">{{ component.title }}</div>
      <span class="badge bg-light text-dark text-uppercase" v-if="component.type">{{ component.type }}</span>
    </div>
    <div class="h-100">
      <component :is="renderer" :config="component.props || {}" class="h-100" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import ChartWidget from './widgets/ChartWidget.vue';
import MetricCard from './widgets/MetricCard.vue';
import TableWidget from './widgets/TableWidget.vue';
import TextBlock from './widgets/TextBlock.vue';
import type { ReportComponent } from '../types';

const props = defineProps<{ component: ReportComponent }>();

const renderer = computed(() => {
  if (props.component.type === 'metricCard') return MetricCard;
  if (props.component.type === 'table') return TableWidget;
  if (props.component.type === 'text') return TextBlock;
  if (props.component.type?.startsWith('chart')) return ChartWidget;
  return TextBlock;
});
</script>
