<template>
  <div class="table-responsive h-100">
    <table class="table table-sm align-middle">
      <thead class="table-light">
        <tr>
          <th v-for="col in safeConfig.columns" :key="col" class="small text-uppercase text-muted">{{ col }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, idx) in safeConfig.rows" :key="idx">
          <td v-for="(cell, index) in row" :key="index">{{ cell }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ config: { title?: string; columns?: string[]; rows?: (string | number)[][] } }>();

const safeConfig = computed(() => ({
  columns: [],
  rows: [],
  ...(props.config || {}),
}));
</script>
