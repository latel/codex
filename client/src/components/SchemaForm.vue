<template>
  <div v-if="schema && schema.properties" class="d-flex flex-column gap-3">
    <div v-for="(field, key) in schema.properties" :key="key">
      <label class="form-label fw-semibold small">{{ field.title || key }}</label>
      <template v-if="field.enum">
        <select
          class="form-select form-select-sm"
          :value="modelValue?.[key] ?? ''"
          @change="event => updateField(key, (event.target as HTMLSelectElement).value)"
        >
          <option v-for="option in field.enum" :key="option" :value="option">{{ option }}</option>
        </select>
      </template>
      <template v-else-if="field.type === 'boolean'">
        <div class="form-check form-switch">
          <input
            class="form-check-input"
            type="checkbox"
            role="switch"
            :checked="Boolean(modelValue?.[key])"
            @change="event => updateField(key, (event.target as HTMLInputElement).checked)"
          />
        </div>
      </template>
      <template v-else-if="field.type === 'number' || field.type === 'integer'">
        <input
          class="form-control form-control-sm"
          type="number"
          :value="modelValue?.[key] ?? ''"
          @input="event => updateField(key, Number((event.target as HTMLInputElement).value))"
        />
      </template>
      <template v-else-if="field.type === 'array'">
        <textarea
          class="form-control form-control-sm"
          rows="3"
          :value="(modelValue?.[key] || []).join(', ')"
          placeholder="以逗号分隔"
          @input="event => updateField(key, (event.target as HTMLTextAreaElement).value.split(',').map(v => v.trim()).filter(Boolean))"
        />
      </template>
      <template v-else>
        <input
          class="form-control form-control-sm"
          :type="key.toLowerCase().includes('color') ? 'color' : 'text'"
          :value="modelValue?.[key] ?? ''"
          @input="event => updateField(key, (event.target as HTMLInputElement).value)"
        />
      </template>
      <div v-if="field.description" class="form-text">{{ field.description }}</div>
    </div>
  </div>
  <div v-else class="text-muted small">没有可编辑的属性。</div>
</template>

<script setup lang="ts">
import type { ComponentSchema } from '../types';

const props = defineProps<{ schema?: ComponentSchema; modelValue?: Record<string, any> }>();
const emit = defineEmits(['update:modelValue']);

const updateField = (key: string, value: any) => {
  emit('update:modelValue', { ...(props.modelValue || {}), [key]: value });
};
</script>
