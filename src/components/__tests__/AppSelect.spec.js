import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AppSelect from '@/components/AppSelect.vue'

const OPTIONS = [
  { value: 'SP', label: 'São Paulo' },
  { value: 'RJ', label: 'Rio de Janeiro' },
  { value: 'MG', label: 'Minas Gerais' }
]

describe('AppSelect', () => {
  it('renders label when provided', () => {
    const wrapper = mount(AppSelect, { props: { label: 'Estado', options: OPTIONS } })
    expect(wrapper.find('.app-label').text()).toContain('Estado')
  })

  it('does not render label when empty', () => {
    const wrapper = mount(AppSelect, { props: { options: OPTIONS } })
    expect(wrapper.find('.app-label').exists()).toBe(false)
  })

  it('shows required star when required', () => {
    const wrapper = mount(AppSelect, { props: { label: 'UF', options: OPTIONS, required: true } })
    expect(wrapper.find('.required-star').exists()).toBe(true)
  })

  it('renders all options', () => {
    const wrapper = mount(AppSelect, { props: { options: OPTIONS, placeholder: '' } })
    const optionEls = wrapper.findAll('option')
    expect(optionEls).toHaveLength(3)
  })

  it('renders placeholder as first disabled option', () => {
    const wrapper = mount(AppSelect, { props: { options: OPTIONS, placeholder: 'Selecione...' } })
    const first = wrapper.find('option')
    expect(first.text()).toBe('Selecione...')
    expect(first.attributes('disabled')).toBeDefined()
  })

  it('emits update:modelValue on change', async () => {
    const wrapper = mount(AppSelect, { props: { options: OPTIONS, modelValue: '' } })
    const select = wrapper.find('select')
    await select.setValue('RJ')
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['RJ'])
  })

  it('renders error message when provided', () => {
    const wrapper = mount(AppSelect, { props: { options: OPTIONS, error: 'Selecione' } })
    expect(wrapper.find('.app-field-error').text()).toBe('Selecione')
  })

  it('renders hint when provided and no error', () => {
    const wrapper = mount(AppSelect, { props: { options: OPTIONS, hint: 'Dica' } })
    expect(wrapper.find('.app-field-hint').text()).toBe('Dica')
  })

  it('applies has-error class on error', () => {
    const wrapper = mount(AppSelect, { props: { options: OPTIONS, error: 'Erro' } })
    expect(wrapper.find('.has-error').exists()).toBe(true)
  })

  it('disables select when disabled prop is true', () => {
    const wrapper = mount(AppSelect, { props: { options: OPTIONS, disabled: true } })
    expect(wrapper.find('select').attributes('disabled')).toBeDefined()
  })
})
