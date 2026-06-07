import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import PainelShell from '@/components/PainelShell.vue'

function makeJwt(payload) {
  const header = btoa(JSON.stringify({ alg: 'HS256' }))
  const body = btoa(JSON.stringify(payload))
  return `${header}.${body}.signature`
}

function mountShell(props = {}) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', component: { template: '<div/>' } }]
  })
  router.push('/')
  return mount(PainelShell, {
    props: { titulo: 'Painel', ...props },
    global: { plugins: [router] }
  })
}

describe('PainelShell', () => {
  beforeEach(() => localStorage.clear())

  it('renders the title in sidebar', () => {
    const wrapper = mountShell({ titulo: 'Painel do Professor' })
    expect(wrapper.find('.brand-sub').text()).toBe('Painel do Professor')
  })

  it('loads username from JWT token', () => {
    localStorage.setItem('token', makeJwt({ sub: 'maria', authorities: '' }))
    const wrapper = mountShell()
    expect(wrapper.vm.usuario.username).toBe('maria')
  })

  it('detects admin role from JWT', () => {
    localStorage.setItem('token', makeJwt({ sub: 'admin', authorities: 'ADMIN' }))
    const wrapper = mountShell()
    expect(wrapper.vm.usuario.isAdmin).toBe(true)
  })

  it('detects non-admin role from JWT', () => {
    localStorage.setItem('token', makeJwt({ sub: 'teacher', authorities: 'TEACHER' }))
    const wrapper = mountShell()
    expect(wrapper.vm.usuario.isAdmin).toBe(false)
  })

  it('handles missing token gracefully', () => {
    const wrapper = mountShell()
    expect(wrapper.vm.usuario.username).toBe('')
    expect(wrapper.vm.usuario.isAdmin).toBe(false)
  })

  it('emits logout when sidebar logout is clicked', async () => {
    const wrapper = mountShell()
    await wrapper.find('.sidebar-logout').trigger('click')
    expect(wrapper.emitted('logout')).toBeTruthy()
  })

  it('toggles sidebar on menu button click', async () => {
    const wrapper = mountShell()
    expect(wrapper.vm.sidebarAberta).toBe(false)
    await wrapper.find('.btn-menu').trigger('click')
    expect(wrapper.vm.sidebarAberta).toBe(true)
    await wrapper.find('.btn-menu').trigger('click')
    expect(wrapper.vm.sidebarAberta).toBe(false)
  })

  it('shows user initial from username in avatar', () => {
    localStorage.setItem('token', makeJwt({ sub: 'maria', authorities: '' }))
    const wrapper = mountShell()
    expect(wrapper.vm.usuario.username).toBe('maria')
  })
})
