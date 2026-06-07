import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AppInput from '@/components/AppInput.vue'

describe('AppInput', () => {
  it('renders label when provided', () => {
    const wrapper = mount(AppInput, { props: { label: 'Nome' } })
    expect(wrapper.find('.app-label').text()).toContain('Nome')
  })

  it('does not render label when empty', () => {
    const wrapper = mount(AppInput)
    expect(wrapper.find('.app-label').exists()).toBe(false)
  })

  it('shows required star when required', () => {
    const wrapper = mount(AppInput, { props: { label: 'Email', required: true } })
    expect(wrapper.find('.required-star').exists()).toBe(true)
  })

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(AppInput, { props: { modelValue: '' } })
    const input = wrapper.find('input')
    await input.setValue('hello')
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['hello'])
  })

  it('renders error message when provided', () => {
    const wrapper = mount(AppInput, { props: { error: 'Campo obrigatório' } })
    expect(wrapper.find('.app-field-error').text()).toBe('Campo obrigatório')
  })

  it('renders hint when provided and no error', () => {
    const wrapper = mount(AppInput, { props: { hint: 'Dica útil' } })
    expect(wrapper.find('.app-field-hint').text()).toBe('Dica útil')
  })

  it('shows error instead of hint when both provided', () => {
    const wrapper = mount(AppInput, { props: { error: 'Erro', hint: 'Dica' } })
    expect(wrapper.find('.app-field-error').exists()).toBe(true)
    expect(wrapper.find('.app-field-hint').exists()).toBe(false)
  })

  it('applies has-error class when error is present', () => {
    const wrapper = mount(AppInput, { props: { error: 'Erro' } })
    expect(wrapper.find('.has-error').exists()).toBe(true)
  })

  it('passes type prop to input element', () => {
    const wrapper = mount(AppInput, { props: { type: 'email' } })
    expect(wrapper.find('input').attributes('type')).toBe('email')
  })

  it('passes placeholder to input element', () => {
    const wrapper = mount(AppInput, { props: { placeholder: 'Digite...' } })
    expect(wrapper.find('input').attributes('placeholder')).toBe('Digite...')
  })

  it('disables input when disabled prop is true', () => {
    const wrapper = mount(AppInput, { props: { disabled: true } })
    expect(wrapper.find('input').attributes('disabled')).toBeDefined()
  })
})
