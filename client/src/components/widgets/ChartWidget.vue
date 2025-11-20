<template>
  <div class="chart-holder h-100">
    <VChart :option="chartOption" autoresize class="h-100" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ config?: Record<string, any> }>();

const chartOption = computed(() => {
  const labels = props.config?.labels || [];
  const color = props.config?.color || '#2e5ceb';
  if (Array.isArray(props.config?.data)) {
    // pie data
    return {
      color: [color, '#24b47e', '#ff9f43', '#ff6b6b', '#6366f1'],
      tooltip: { trigger: 'item' },
      legend: { bottom: 0 },
      series: [
        {
          type: 'pie',
          radius: ['35%', '70%'],
          data: props.config.data,
          label: { formatter: '{b}: {d}%'}
        },
      ],
    };
  }

  const seriesData = props.config?.series || [];
  const type = props.config?.type || 'line';

  return {
    color: [color],
    tooltip: { trigger: 'axis' },
    grid: { left: '6%', right: '4%', bottom: '10%', containLabel: true },
    xAxis: { type: 'category', data: labels },
    yAxis: { type: 'value' },
    series: [
      {
        name: props.config?.title || 'series',
        type,
        smooth: true,
        areaStyle: type === 'line' ? { opacity: 0.15 } : undefined,
        data: seriesData,
      },
    ],
  };
});
</script>

<style scoped>
.chart-holder {
  min-height: 240px;
}
</style>
