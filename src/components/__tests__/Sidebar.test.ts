import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createWebHistory } from 'vue-router'
import Sidebar from '../Sidebar.vue'

const mockRouter = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: { template: '<div>Dashboard</div>' } },
    { path: '/add-record', component: { template: '<div>Add Record</div>' } },
  ],
})

describe('Sidebar', () => {
  it('should toggle between collapsed and expanded states', () => {
    const expandedWrapper = mount(Sidebar, {
      props: { isCollapsed: false },
      global: { plugins: [mockRouter] },
    })

    const collapsedWrapper = mount(Sidebar, {
      props: { isCollapsed: true },
      global: { plugins: [mockRouter] },
    })

    expect(expandedWrapper.classes()).toContain('w-64')
    expect(collapsedWrapper.classes()).toContain('w-16')
  })

  it('should emit toggle event when toggle button is clicked', async () => {
    const wrapper = mount(Sidebar, {
      global: { plugins: [mockRouter] },
    })

    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('toggle')).toHaveLength(1)
  })
})
