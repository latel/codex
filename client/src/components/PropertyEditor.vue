<template>
  <div class="card shadow-sm border-0 h-100">
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div>
          <div class="fw-semibold">属性编辑器</div>
          <div class="text-muted small">按照 JSON Schema 驱动实时更新</div>
        </div>
        <button v-if="component" class="btn btn-sm btn-outline-danger" @click="emit('remove', component.id)">
          <i class="bi bi-trash"></i>
        </button>
      </div>
      <div v-if="component">
        <div class="d-flex align-items-center gap-2 mb-2">
          <span class="badge text-bg-light text-uppercase">{{ component.type }}</span>
          <span class="fw-semibold">{{ component.title }}</span>
        </div>
        <SchemaForm :schema="component.schema" :model-value="component.props || {}" @update:model-value="onUpdate" />
      </div>
      <div v-else class="text-muted small">选中布局中的组件以编辑属性。</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SchemaForm from './SchemaForm.vue';
import type { ReportComponent } from '../types';

const props = defineProps<{ component?: ReportComponent | null }>();
const emit = defineEmits(['update', 'remove']);

const onUpdate = (value: Record<string, any>) => {
  if (!props.component) return;
  emit('update', { ...props.component, props: value });
};
</script>
