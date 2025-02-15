<template>
  <div class="space-y-8 p-8">
    <div class="flex items-center">
      <div class="w-8 h-8 bg-blue-600 rounded flex items-center justify-center mr-3">
        <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path
            d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"
          />
        </svg>
      </div>
      <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
    </div>

    <div>
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Summaries</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <div
          v-for="card in summaryCards"
          :key="card.title"
          class="bg-white rounded-lg border border-gray-300 p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        >
          <h3 class="text-base font-medium text-gray-700 mb-2">{{ card.title }}</h3>
          <p class="text-2xl font-semibold text-gray-900">{{ card.value }}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          v-for="card in additionalSummaryCards"
          :key="card.title"
          class="bg-white rounded-lg border border-gray-300 p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        >
          <h3 class="text-base font-medium text-gray-700 mb-2">{{ card.title }}</h3>
          <p class="text-2xl font-semibold text-gray-900">{{ card.value }}</p>
        </div>
      </div>
    </div>

    <div>
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Quick Menu</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <button
          v-for="item in quickMenuItems"
          :key="item.title"
          class="bg-white rounded-lg border border-gray-300 p-6 shadow-sm hover:shadow-md transition-all duration-200 text-left group hover:border-blue-300"
        >
          <h3
            class="text-base font-medium text-gray-700 group-hover:text-blue-600 transition-colors duration-200"
          >
            {{ item.title }}
          </h3>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  const summaryCards = [
    { title: 'Total Records', value: '1,234' },
    { title: 'Records Pending', value: '56' },
    { title: 'Processes Pending', value: '23' },
  ]

  const additionalSummaryCards = [
    { title: 'Submitted Today', value: '45' },
    { title: 'Submitted this Month', value: '678' },
  ]

  const quickMenuItems = [
    { title: 'Add a new record' },
    { title: 'View past records' },
    { title: 'Process new records' },
  ]
</script>
