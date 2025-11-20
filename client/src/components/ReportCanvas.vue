<template>
  <div class="canvas" @dragover.prevent @drop.prevent="onDrop">
    <GridLayout
      :layout="layout"
      :col-num="layoutConfig.colNum"
      :row-height="layoutConfig.rowHeight"
      :is-draggable="true"
      :is-resizable="true"
      :use-css-transforms="true"
      @layout-updated="onLayoutUpdated"
      class="shadow-sm rounded-4 bg-white p-2"
    >
      <GridItem
        v-for="item in layout"
        :key="item.i"
        class="report-block"
        :x="item.x"
        :y="item.y"
        :w="item.w"
        :h="item.h"
        :i="item.i"
      >
        <div
          :class="['h-100 rounded-4 p-3', selectedId === item.i ? 'border border-primary shadow-sm' : 'border border-light']"
          role="button"
          @click="() => emit('select', item.i)"
        >
          <ReportWidget v-if="componentMap[item.i]" :component="componentMap[item.i]!" />
          <div v-else class="text-muted small">组件数据缺失</div>
        </div>
      </GridItem>
    </GridLayout>
    <div v-if="!layout.length" class="text-center text-muted py-5">
      拖拽左侧组件或点击“加入布局”开始搭建
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { GridItem, GridLayout } from 'vue3-grid-layout';
import type { LayoutItem } from 'vue3-grid-layout';
import ReportWidget from './ReportWidget.vue';
import type { ReportComponent } from '../types';

const props = defineProps<{
  components: ReportComponent[];
  layoutConfig?: { colNum?: number; rowHeight?: number };
  selectedId?: string | number | null;
}>();
const emit = defineEmits(['layoutChange', 'select', 'drop']);

const layout = computed<LayoutItem[]>(() => {
  return (props.components || []).map((component, idx) => {
    const l = component.layout || { x: 0, y: idx * 2, w: 3, h: 2 };
    return { ...l, i: String(component.id ?? idx) };
  });
});

const layoutConfig = computed(() => ({
  colNum: props.layoutConfig?.colNum ?? 12,
  rowHeight: props.layoutConfig?.rowHeight ?? 42,
}));

const componentMap = computed<Record<string, ReportComponent | undefined>>(() => {
  const mapping: Record<string, ReportComponent | undefined> = {};
  (props.components || []).forEach((c, idx) => {
    const key = String(c.id ?? idx);
    mapping[key] = c;
  });
  return mapping;
});

const onLayoutUpdated = (newLayout: LayoutItem[]) => {
  emit('layoutChange', newLayout);
};

const onDrop = (event: DragEvent) => {
  const type = event.dataTransfer?.getData('component-type');
  if (type) {
    emit('drop', type);
  }
};
</script>

<style scoped>
.canvas {
  min-height: 420px;
}
.report-block {
  background: transparent;
}
</style>
