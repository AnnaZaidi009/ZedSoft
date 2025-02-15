import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FeatureCard from '../FeatureCard.vue'

const defaultProps = {
  title: 'Test Title',
  description: 'Test description',
  icon: '🚀',
}

describe('FeatureCard', () => {
  it('should render all props correctly', () => {
    const wrapper = mount(FeatureCard, {
      props: defaultProps,
    })

    expect(wrapper.text()).toContain(defaultProps.title)
    expect(wrapper.text()).toContain(defaultProps.description)
    expect(wrapper.text()).toContain(defaultProps.icon)
    expect(wrapper.classes()).toContain('bg-white')
  })
})
