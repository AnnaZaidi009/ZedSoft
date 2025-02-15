<template>
  <div
    :class="sidebarClasses"
    class="bg-white shadow-lg border-r border-gray-200 flex flex-col h-screen"
  >
    <div class="p-4 border-b border-gray-200">
      <div class="flex items-center justify-between">
        <div class="flex items-center">
          <div
            class="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center text-white font-bold text-lg"
          >
            NF
          </div>
          <span v-if="!isCollapsed" class="ml-3 text-xl font-semibold text-gray-900"
            >Dashboard</span
          >
        </div>

        <button
          @click="$emit('toggle')"
          class="p-1 rounded-md hover:bg-gray-100 transition-colors duration-200"
          :class="isCollapsed ? 'ml-2' : ''"
        >
          <svg
            class="w-4 h-4 text-gray-600 transition-transform duration-200"
            :class="isCollapsed ? 'rotate-180' : ''"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      </div>
    </div>

    <nav class="flex-1 px-2 py-4 space-y-1">
      <template v-for="item in navigationItems" :key="item.name">
        <router-link
          v-if="item.route !== '#'"
          :to="item.route"
          custom
          v-slot="{ isActive, navigate }"
        >
          <div
            @click.stop="navigate"
            :class="[
              isActive
                ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
              'group flex items-center text-sm font-medium rounded-l-md transition-colors duration-200 px-3 py-2 cursor-pointer',
              isCollapsed ? 'justify-center' : '',
            ]"
          >
            <div class="flex-shrink-0 w-5 h-5" :class="[isCollapsed ? 'mr-0' : 'mr-3']">
              <component :is="getIcon(item.name)" />
            </div>
            <span v-if="!isCollapsed" class="truncate">{{ item.name }}</span>
          </div>
        </router-link>

        <div
          v-else
          @click.stop
          :class="[
            'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
            'group flex items-center text-sm font-medium rounded-l-md transition-colors duration-200 px-3 py-2 cursor-pointer',
            isCollapsed ? 'justify-center' : '',
          ]"
        >
          <div class="flex-shrink-0 w-5 h-5" :class="[isCollapsed ? 'mr-0' : 'mr-3']">
            <component :is="getIcon(item.name)" />
          </div>
          <span v-if="!isCollapsed" class="truncate">{{ item.name }}</span>
        </div>
      </template>
    </nav>
  </div>
</template>

<script setup lang="ts">
  import { computed, h } from 'vue'

  interface Props {
    isCollapsed?: boolean
  }

  const props = withDefaults(defineProps<Props>(), {
    isCollapsed: false,
  })

  defineEmits<{
    toggle: []
  }>()

  const sidebarClasses = computed(() => [
    'transition-all duration-300 ease-in-out',
    props.isCollapsed ? 'w-16' : 'w-64',
  ])

  const navigationItems = [
    { name: 'Dashboard', route: '/' },
    { name: 'Records', route: '/add-record' },
    { name: 'My Account', route: '#' },
    { name: 'Users', route: '#' },
    { name: 'Security', route: '#' },
    { name: 'Change Theme', route: '#' },
    { name: 'Info', route: '#' },
  ]

  const getIcon = (name: string) => {
    const iconProps = {
      fill: 'currentColor',
      viewBox: '0 0 20 20',
      class: 'w-5 h-5',
    }

    switch (name) {
      case 'Dashboard':
        return h(
          'svg',
          iconProps,
          h('path', {
            d: 'M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z',
          })
        )
      case 'Records':
        return h('svg', iconProps, [
          h('path', { d: 'M9 2a1 1 0 000 2h2a1 1 0 100-2H9z' }),
          h('path', {
            'fill-rule': 'evenodd',
            d: 'M4 5a2 2 0 012-2v1a1 1 0 001 1h6a1 1 0 001-1V3a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3z',
            'clip-rule': 'evenodd',
          }),
        ])
      case 'My Account':
        return h(
          'svg',
          iconProps,
          h('path', {
            'fill-rule': 'evenodd',
            d: 'M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z',
            'clip-rule': 'evenodd',
          })
        )
      case 'Users':
        return h(
          'svg',
          iconProps,
          h('path', {
            d: 'M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z',
          })
        )
      case 'Security':
        return h(
          'svg',
          iconProps,
          h('path', {
            'fill-rule': 'evenodd',
            d: 'M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z',
            'clip-rule': 'evenodd',
          })
        )
      case 'Change Theme':
        return h(
          'svg',
          iconProps,
          h('path', {
            'fill-rule': 'evenodd',
            d: 'M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z',
            'clip-rule': 'evenodd',
          })
        )
      case 'Info':
        return h(
          'svg',
          iconProps,
          h('path', {
            'fill-rule': 'evenodd',
            d: 'M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z',
            'clip-rule': 'evenodd',
          })
        )
      default:
        return h('div')
    }
  }
</script>
