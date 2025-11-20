<template>
  <div class="app-shell">
    <header class="navbar navbar-expand-lg bg-white shadow-sm">
      <div class="container-fluid py-2">
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-primary-subtle text-primary rounded-pill">ECharts</span>
          <h4 class="mb-0 fw-bold">可视化报表工坊</h4>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span class="text-muted small">Vue3 + Bootstrap5 + MidwayJS</span>
          <a href="https://echarts.apache.org" target="_blank" class="btn btn-outline-secondary btn-sm">ECharts Docs</a>
        </div>
      </div>
    </header>

    <RouterView />
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
</script>
