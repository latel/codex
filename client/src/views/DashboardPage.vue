<template>
  <div class="container-fluid py-4">
    <div class="d-flex align-items-center justify-content-between mb-4">
      <div>
        <div class="text-uppercase text-muted small">可视化报表系统</div>
        <h2 class="fw-bold">拖拽式报表搭建</h2>
      </div>
      <div class="d-flex align-items-center gap-2">
        <span v-if="store.error" class="badge text-bg-warning">{{ store.error }}</span>
        <button class="btn btn-outline-secondary" @click="refresh">刷新</button>
        <button class="btn btn-primary" :disabled="!editableReport" @click="save">
          <i class="bi bi-save me-1"></i> 保存报表
        </button>
      </div>
    </div>

    <div class="row g-4">
      <div class="col-12 col-lg-3">
        <ProjectNavigator
          :projects="store.projects"
          :current-project-id="store.currentProjectId"
          :menus="store.menus"
          @select-project="onSelectProject"
          @select-report="openReport"
          @create-project="store.addProject"
        />
      </div>

      <div class="col-12 col-lg-9">
        <div class="card border-0 shadow-sm mb-4">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div>
                <div class="fw-semibold">组件库</div>
                <div class="text-muted small">拖拽或点击加入布局，属性由 JSON Schema 驱动</div>
              </div>
              <div class="text-muted small">{{ COMPONENT_LIBRARY.length }} 种基础组件</div>
            </div>
            <ComponentLibrary :library="COMPONENT_LIBRARY" @add="onAddComponent" />
          </div>
        </div>

        <div class="row g-3 align-items-start">
          <div class="col-12 col-xl-8">
            <div class="card border-0 shadow-sm mb-3">
              <div class="card-body d-flex justify-content-between align-items-center">
                <div>
                  <div class="fw-semibold">{{ editableReport?.title || '未选择报表' }}</div>
                  <div class="text-muted small">自由拖拽、调整尺寸，布局实时保存到 schema 中</div>
                </div>
                <div class="d-flex gap-2">
                  <select class="form-select form-select-sm" v-model.number="localRowHeight">
                    <option :value="36">紧凑</option>
                    <option :value="42">常规</option>
                    <option :value="52">舒展</option>
                  </select>
                  <select class="form-select form-select-sm" v-model.number="localColNum">
                    <option :value="12">12列</option>
                    <option :value="16">16列</option>
                  </select>
                </div>
              </div>
            </div>
            <ReportCanvas
              :components="editableReport?.components || []"
              :layout-config="{ colNum: localColNum, rowHeight: localRowHeight }"
              :selected-id="selectedComponentId"
              @layout-change="onLayoutChange"
              @select="onSelectComponent"
              @drop="onDrop"
            />
          </div>
          <div class="col-12 col-xl-4">
            <PropertyEditor
              :component="selectedComponent"
              @update="onUpdateComponent"
              @remove="removeComponent"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { LayoutItem } from 'vue3-grid-layout';
import ComponentLibrary from '../components/ComponentLibrary.vue';
import ProjectNavigator from '../components/ProjectNavigator.vue';
import PropertyEditor from '../components/PropertyEditor.vue';
import ReportCanvas from '../components/ReportCanvas.vue';
import { COMPONENT_LIBRARY, createComponentFromMeta } from '../data/componentLibrary';
import { useReportStore } from '../stores/reportStore';
import type { ReportComponent, ReportPage } from '../types';

const store = useReportStore();
const route = useRoute();
const router = useRouter();
const editableReport = ref<ReportPage | null>(store.currentReport);
const selectedComponentId = ref<string | number | null>(null);
const localColNum = ref(12);
const localRowHeight = ref(42);

onMounted(async () => {
  await store.bootstrap();
  syncWithRoute();
});

watch(
  () => store.currentReport,
  report => {
    editableReport.value = report ? JSON.parse(JSON.stringify(report)) : null;
    selectedComponentId.value = report?.components?.[0]?.id || null;
    if (report?.layoutConfig) {
      localColNum.value = report.layoutConfig.colNum || 12;
      localRowHeight.value = report.layoutConfig.rowHeight || 42;
    }
  },
  { immediate: true }
);

watch(localColNum, val => {
  if (editableReport.value) {
    editableReport.value.layoutConfig = { ...(editableReport.value.layoutConfig || {}), colNum: val };
  }
});
watch(localRowHeight, val => {
  if (editableReport.value) {
    editableReport.value.layoutConfig = { ...(editableReport.value.layoutConfig || {}), rowHeight: val };
  }
});

const selectedComponent = computed<ReportComponent | null>(() => {
  if (!editableReport.value) return null;
  return editableReport.value.components.find(c => String(c.id) === String(selectedComponentId.value)) || null;
});

const onSelectProject = async (projectId: number) => {
  await store.selectProject(projectId);
  const targetReport = store.reports[0];
  if (targetReport) openReport(targetReport.id);
};

const openReport = async (reportId: number) => {
  await store.loadReportDetail(reportId);
  selectedComponentId.value = store.currentReport?.components?.[0]?.id || null;
  router.replace({ name: 'project', params: { projectId: store.currentProjectId, reportId } });
};

const syncWithRoute = async () => {
  const projectId = Number(route.params.projectId || store.currentProjectId);
  const reportId = Number(route.params.reportId || store.currentReportId);
  if (projectId) await store.selectProject(projectId);
  if (reportId) await openReport(reportId);
};

const onAddComponent = (type: string) => {
  if (!editableReport.value) return;
  const meta = COMPONENT_LIBRARY.find(item => item.type === type);
  if (!meta) return;
  const instance = createComponentFromMeta(meta);
  instance.layout = { ...(instance.layout || { w: meta.layout.w, h: meta.layout.h }), y: editableReport.value.components.length * 2, x: 0 };
  editableReport.value.components.push(instance);
  selectedComponentId.value = instance.id || null;
};

const onDrop = (type: string) => onAddComponent(type);

const onLayoutChange = (newLayout: LayoutItem[]) => {
  if (!editableReport.value) return;
  editableReport.value.components = editableReport.value.components.map(component => {
    const layout = newLayout.find(item => item.i === String(component.id));
    return layout
      ? { ...component, layout: { x: layout.x, y: layout.y, w: layout.w, h: layout.h, i: layout.i as any } }
      : component;
  });
};

const onSelectComponent = (id: string | number) => {
  selectedComponentId.value = id;
};

const onUpdateComponent = (updated: ReportComponent) => {
  if (!editableReport.value) return;
  const idx = editableReport.value.components.findIndex(c => c.id === updated.id);
  if (idx >= 0) {
    editableReport.value.components[idx] = { ...editableReport.value.components[idx], ...updated };
  }
};

const removeComponent = (id: string | number) => {
  if (!editableReport.value) return;
  editableReport.value.components = editableReport.value.components.filter(c => String(c.id) !== String(id));
  if (String(selectedComponentId.value) === String(id)) {
    selectedComponentId.value = editableReport.value.components[0]?.id || null;
  }
};

const save = async () => {
  if (!editableReport.value) return;
  await store.saveReport(editableReport.value.id, {
    ...editableReport.value,
    components: editableReport.value.components,
    layoutConfig: { colNum: localColNum.value, rowHeight: localRowHeight.value },
  });
};

const refresh = async () => {
  if (store.currentProjectId) {
    await store.selectProject(store.currentProjectId);
  }
};
</script>
