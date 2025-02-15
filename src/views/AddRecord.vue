<template>
  <DashboardLayout :isCollapsed="isCollapsed" @toggle="toggleSidebar">
    <div class="p-8">
      <div class="flex items-center justify-between mb-8">
        <div class="flex items-center">
          <div class="w-8 h-8 bg-green-500 rounded flex items-center justify-center mr-3">
            <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2L3 7v11a2 2 0 002 2h4v-6h2v6h4a2 2 0 002-2V7l-7-5z" />
            </svg>
          </div>
          <h1 class="text-3xl font-bold text-blue-600">Add Record</h1>
        </div>
        <div class="flex items-center space-x-4">
          <button class="p-2 text-blue-600 hover:bg-blue-50 rounded">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2zM3 16a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z"
              />
            </svg>
          </button>
          <button class="p-2 text-red-500 hover:bg-red-50 rounded">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>

      <div class="flex items-center justify-center mb-8">
        <div class="flex items-center space-x-4">
          <div v-for="step in steps" :key="step.number" class="flex items-center">
            <div
              :class="[
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                currentStep >= step.number ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600',
              ]"
            >
              {{ step.number }}
            </div>
            <div
              v-if="step.number < steps.length"
              :class="['w-16 h-1 mx-2', currentStep > step.number ? 'bg-blue-600' : 'bg-gray-300']"
            ></div>
          </div>
        </div>
      </div>

      <div class="max-w-4xl mx-auto">
        <Step1Basic v-if="currentStep === 1" />
        <Step2Judicial v-if="currentStep === 2" />
        <Step3Seals v-if="currentStep === 3" />
      </div>

      <div class="flex justify-between mt-8 max-w-4xl mx-auto">
        <button
          v-if="currentStep > 1"
          @click="previousStep"
          class="px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors duration-200"
        >
          Previous
        </button>
        <div v-else></div>

        <button
          @click="nextStep"
          class="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
        >
          {{ currentStep === 3 ? 'Finish' : 'Next' }}
        </button>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import DashboardLayout from '../components/DashboardLayout.vue'
  import Step1Basic from '../components/addRecord/Step1Basic.vue'
  import Step2Judicial from '../components/addRecord/Step2Judicial.vue'
  import Step3Seals from '../components/addRecord/Step3Seals.vue'
  import { useSidebar } from '../composables/useSidebar'

  const { isCollapsed, toggleSidebar } = useSidebar()

  const currentStep = ref(1)
  const steps = [
    { number: 1, title: 'Basic Information' },
    { number: 2, title: 'Judicial Case References' },
    { number: 3, title: 'Seals' },
  ]

  const nextStep = () => {
    if (currentStep.value < 3) {
      currentStep.value++
    }
  }

  const previousStep = () => {
    if (currentStep.value > 1) {
      currentStep.value--
    }
  }
</script>
