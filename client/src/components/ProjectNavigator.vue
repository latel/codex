<template>
  <div class="card shadow-sm border-0 h-100">
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div>
          <div class="fw-semibold">报表项目</div>
          <div class="text-muted small">独立菜单与报表页管理</div>
        </div>
        <button class="btn btn-outline-primary btn-sm" @click="showNew = !showNew">
          <i class="bi bi-plus me-1"></i> 新项目
        </button>
      </div>
      <div v-if="showNew" class="bg-light rounded-3 p-2 mb-3">
        <div class="row g-2">
          <div class="col-7">
            <input v-model="newProject.name" class="form-control form-control-sm" placeholder="名称" />
          </div>
          <div class="col-5">
            <button class="btn btn-primary btn-sm w-100" :disabled="!newProject.name" @click="onCreate">创建</button>
          </div>
        </div>
      </div>
      <div class="list-group mb-3">
        <button
          v-for="project in projects"
          :key="project.id"
          type="button"
          class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
          :class="{ active: project.id === currentProjectId }"
          @click="emit('selectProject', project.id)"
        >
          <div>
            <div class="fw-semibold">{{ project.name }}</div>
            <div class="small" v-if="project.description">{{ project.description }}</div>
          </div>
          <i class="bi" :class="project.id === currentProjectId ? 'bi-pin-angle-fill' : 'bi-chevron-right'" />
        </button>
      </div>
      <div>
        <div class="d-flex align-items-center justify-content-between mb-2">
          <span class="fw-semibold">菜单 / 报表</span>
          <span class="text-muted small">点击打开报表页</span>
        </div>
        <div class="d-grid gap-2">
          <button
            v-for="menu in menus"
            :key="menu.id"
            class="btn btn-outline-secondary btn-sm text-start"
            @click="menu.reportPageId && emit('selectReport', menu.reportPageId)"
          >
            <div class="fw-semibold">{{ menu.title }}</div>
            <div class="small text-muted">绑定报表 #{{ menu.reportPageId || '未配置' }}</div>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { MenuItem, Project } from '../types';

defineProps<{
  projects: Project[];
  currentProjectId: number | null;
  menus: MenuItem[];
}>();
const emit = defineEmits(['selectProject', 'selectReport', 'createProject']);

const showNew = ref(false);
const newProject = ref({ name: '', description: '' });

const onCreate = () => {
  emit('createProject', { ...newProject.value });
  newProject.value = { name: '', description: '' };
  showNew.value = false;
};
</script>
