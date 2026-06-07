import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AppButton from '@/components/AppButton.vue'

describe('AppButton', () => {
  it('renders slot content', () => {
    const wrapper = mount(AppButton, { slots: { default: 'Click me' } })
    expect(wrapper.text()).toContain('Click me')
  })

  it('applies primary variant class by default', () => {
    const wrapper = mount(AppButton)
    expect(wrapper.classes()).toContain('app-btn--primary')
  })

  it('applies the variant class based on prop', () => {
    const wrapper = mount(AppButton, { props: { variant: 'danger' } })
    expect(wrapper.classes()).toContain('app-btn--danger')
  })

  it('is disabled when disabled prop is true', () => {
    const wrapper = mount(AppButton, { props: { disabled: true } })
    expect(wrapper.attributes('disabled')).toBeDefined()
  })

  it('is disabled when loading prop is true', () => {
    const wrapper = mount(AppButton, { props: { loading: true } })
    expect(wrapper.attributes('disabled')).toBeDefined()
  })

  it('shows spinner when loading', () => {
    const wrapper = mount(AppButton, { props: { loading: true } })
    expect(wrapper.find('.btn-spinner').exists()).toBe(true)
  })

  it('does not show spinner when not loading', () => {
    const wrapper = mount(AppButton)
    expect(wrapper.find('.btn-spinner').exists()).toBe(false)
  })

  it('applies full-width class when full prop is true', () => {
    const wrapper = mount(AppButton, { props: { full: true } })
    expect(wrapper.classes()).toContain('app-btn--full')
  })

  it('uses button type by default', () => {
    const wrapper = mount(AppButton)
    expect(wrapper.attributes('type')).toBe('button')
  })

  it('can set type to submit', () => {
    const wrapper = mount(AppButton, { props: { type: 'submit' } })
    expect(wrapper.attributes('type')).toBe('submit')
  })
})
