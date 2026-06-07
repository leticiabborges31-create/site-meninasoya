import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import Cadastro from '@/views/Cadastro.vue'

vi.mock('@/service/api.js', () => ({
  default: {
    post: vi.fn()
  }
}))

import api from '@/service/api.js'

function makeRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/cadastro', component: Cadastro },
      { path: '/admin', component: { template: '<div>Admin</div>' } }
    ]
  })
}

function mountCadastro() {
  const router = makeRouter()
  router.push('/cadastro')
  return mount(Cadastro, {
    global: {
      plugins: [router]
    }
  })
}

describe('Cadastro — validar()', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns errors for all empty fields', () => {
    const wrapper = mountCadastro()
    const vm = wrapper.vm
    const isValid = vm.validar()
    expect(isValid).toBe(false)
    expect(vm.erros.nome).toBe('Nome obrigatório')
    expect(vm.erros.email).toBe('Email obrigatório')
    expect(vm.erros.cpf).toBe('CPF inválido')
    expect(vm.erros.uf).toBe('Selecione um estado')
    expect(vm.erros.escola).toBe('Escola obrigatória')
    expect(vm.erros.senha).toBe('Mínimo de 8 caracteres')
  })

  it('returns no errors when all fields are valid', () => {
    const wrapper = mountCadastro()
    const vm = wrapper.vm
    vm.form.nome = 'Maria Silva'
    vm.form.email = 'maria@test.com'
    vm.form.cpf = '123.456.789-00'
    vm.form.uf = 'SP'
    vm.form.escola = 'Escola Teste'
    vm.form.senha = '12345678'
    const isValid = vm.validar()
    expect(isValid).toBe(true)
    expect(Object.keys(vm.erros)).toHaveLength(0)
  })

  it('rejects CPF with fewer than 11 digits', () => {
    const wrapper = mountCadastro()
    const vm = wrapper.vm
    vm.form.nome = 'Maria'
    vm.form.email = 'maria@test.com'
    vm.form.cpf = '123.456'
    vm.form.uf = 'SP'
    vm.form.escola = 'Escola'
    vm.form.senha = '12345678'
    expect(vm.validar()).toBe(false)
    expect(vm.erros.cpf).toBe('CPF inválido')
  })

  it('rejects short password', () => {
    const wrapper = mountCadastro()
    const vm = wrapper.vm
    vm.form.nome = 'Maria'
    vm.form.email = 'maria@test.com'
    vm.form.cpf = '123.456.789-00'
    vm.form.uf = 'SP'
    vm.form.escola = 'Escola'
    vm.form.senha = '1234567'
    expect(vm.validar()).toBe(false)
    expect(vm.erros.senha).toBe('Mínimo de 8 caracteres')
  })
})

describe('Cadastro — cadastrar()', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('submits form data with cleaned CPF', async () => {
    api.post.mockResolvedValue({ data: {} })
    const wrapper = mountCadastro()
    const vm = wrapper.vm
    vm.form.nome = 'Maria Silva'
    vm.form.email = 'maria@test.com'
    vm.form.cpf = '123.456.789-00'
    vm.form.idade = 30
    vm.form.uf = 'sp'
    vm.form.escola = 'Escola Teste'
    vm.form.linkCurriculoLattes = ''
    vm.form.senha = '12345678'

    await vm.cadastrar()
    await flushPromises()

    expect(api.post).toHaveBeenCalledWith('/api/professores/cadastro', expect.objectContaining({
      nome: 'Maria Silva',
      cpf: '12345678900',
      uf: 'SP'
    }))
    expect(vm.sucesso).toBe(true)
  })

  it('does not submit when validation fails', async () => {
    const wrapper = mountCadastro()
    await wrapper.vm.cadastrar()
    expect(api.post).not.toHaveBeenCalled()
    expect(wrapper.vm.sucesso).toBe(false)
  })

  it('handles API error gracefully', async () => {
    api.post.mockRejectedValue({
      response: { data: { message: 'Email já cadastrado' } }
    })
    const wrapper = mountCadastro()
    const vm = wrapper.vm
    vm.form.nome = 'Maria'
    vm.form.email = 'maria@test.com'
    vm.form.cpf = '123.456.789-00'
    vm.form.uf = 'SP'
    vm.form.escola = 'Escola'
    vm.form.senha = '12345678'

    await vm.cadastrar()
    await flushPromises()

    expect(vm.erroGeral).toBe('Email já cadastrado')
    expect(vm.sucesso).toBe(false)
  })
})
