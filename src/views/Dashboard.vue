<template>
  <DashboardLayout :isCollapsed="isCollapsed" @toggle="toggleSidebar">
    <DashboardContent />
  </DashboardLayout>
</template>

<script setup lang="ts">
  import DashboardLayout from '../components/DashboardLayout.vue'
  import DashboardContent from '../components/DashboardContent.vue'
  import { useSidebar } from '../composables/useSidebar'

  const { isCollapsed, toggleSidebar } = useSidebar()
</script>
