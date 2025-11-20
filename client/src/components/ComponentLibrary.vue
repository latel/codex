<template>
  <div class="row g-3">
    <div v-for="meta in library" :key="meta.type" class="col-12 col-md-4 col-lg-3">
      <div
        class="card h-100 shadow-sm border-0"
        draggable="true"
        @dragstart="event => onDragStart(event, meta.type)"
      >
        <div class="card-body">
          <div class="d-flex align-items-center gap-2 mb-2">
            <div class="icon-circle">
              <i :class="`bi ${meta.icon}`"></i>
            </div>
            <div>
              <div class="fw-semibold">{{ meta.title }}</div>
              <div class="text-muted small">{{ meta.description }}</div>
            </div>
          </div>
          <button class="btn btn-outline-primary btn-sm w-100" @click="emit('add', meta.type)">
            加入布局
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ComponentMeta } from '../data/componentLibrary';

defineProps<{ library: ComponentMeta[] }>();
const emit = defineEmits(['add']);

const onDragStart = (event: DragEvent, type: string) => {
  event.dataTransfer?.setData('component-type', type);
  event.dataTransfer?.setData('text/plain', type);
};
</script>

<style scoped>
.icon-circle {
  background: #e8edff;
  color: #2e5ceb;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 12px;
}
</style>
