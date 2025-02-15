<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar :isCollapsed="isCollapsed" @toggle="$emit('toggle')" />

    <div class="flex-1 flex flex-col overflow-hidden">
      <main class="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
  import Sidebar from './Sidebar.vue'

  interface Props {
    isCollapsed?: boolean
  }

  withDefaults(defineProps<Props>(), {
    isCollapsed: false,
  })

  defineEmits<{
    toggle: []
  }>()
</script>
