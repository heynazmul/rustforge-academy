<script setup lang="ts">
import { computed, ref } from 'vue';
type Task = { id: number; title: string; completed: boolean };
const props = defineProps<{ tasks: Task[] }>();
const openOnly = ref(false);
const visible = computed(() => props.tasks.filter(t => !openOnly.value || !t.completed));
</script>
<template>
  <section>
    <h1>My tasks</h1>
    <button @click="openOnly = !openOnly">Toggle open tasks</button>
    <ul><li v-for="t in visible" :key="t.id">{{ t.completed ? '✓ ' : '' }}{{ t.title }}</li></ul>
  </section>
</template>
