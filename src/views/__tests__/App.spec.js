import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import App from '@/App.vue'

function makeJwt(payload) {
  const header = btoa(JSON.stringify({ alg: 'HS256' }))
  const body = btoa(JSON.stringify(payload))
  return `${header}.${body}.signature`
}

function makeRouter(initialRoute = '/') {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div>Home</div>' } },
      { path: '/admin', component: { template: '<div>Admin</div>' } },
      { path: '/painel', component: { template: '<div>Painel</div>' } },
      { path: '/painel-admin', component: { template: '<div>PainelAdmin</div>' } },
      { path: '/cadastro', component: { template: '<div>Cadastro</div>' } },
      { path: '/parceria', component: { template: '<div>Parceria</div>' } },
      { path: '/coordenacao', component: { template: '<div>Coordenacao</div>' } },
      { path: '/atividades', component: { template: '<div>Atividades</div>' } }
    ]
  })
  router.push(initialRoute)
  return router
}

describe('App.vue — mostrarNavbar', () => {
  beforeEach(() => localStorage.clear())

  it('shows navbar on public routes', async () => {
    const router = makeRouter('/')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.find('.navbar').exists()).toBe(true)
  })

  it('hides navbar on /painel', async () => {
    localStorage.setItem('logado', 'true')
    const router = makeRouter('/painel')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.find('.navbar').exists()).toBe(false)
  })

  it('hides navbar on /admin', async () => {
    const router = makeRouter('/admin')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.find('.navbar').exists()).toBe(false)
  })

  it('hides navbar on /cadastro', async () => {
    const router = makeRouter('/cadastro')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.find('.navbar').exists()).toBe(false)
  })
})

describe('App.vue — rotaAdministracao', () => {
  beforeEach(() => localStorage.clear())

  it('returns /admin when not logged in', async () => {
    const router = makeRouter('/')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.vm.rotaAdministracao).toBe('/admin')
  })

  it('returns /painel for non-admin logged-in user', async () => {
    localStorage.setItem('logado', 'true')
    localStorage.setItem('token', makeJwt({ sub: 'teacher', authorities: 'TEACHER' }))
    const router = makeRouter('/')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.vm.rotaAdministracao).toBe('/painel')
  })

  it('returns /painel-admin for admin user', async () => {
    localStorage.setItem('logado', 'true')
    localStorage.setItem('token', makeJwt({ sub: 'admin', authorities: 'ADMIN' }))
    const router = makeRouter('/')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.vm.rotaAdministracao).toBe('/painel-admin')
  })
})

describe('App.vue — atualizarAuth', () => {
  beforeEach(() => localStorage.clear())

  it('sets logado=false when localStorage empty', async () => {
    const router = makeRouter('/')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.vm.logado).toBe(false)
    expect(wrapper.vm.isAdmin).toBe(false)
  })

  it('parses admin role from JWT', async () => {
    localStorage.setItem('logado', 'true')
    localStorage.setItem('token', makeJwt({ sub: 'admin', authorities: 'ADMIN' }))
    const router = makeRouter('/')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.vm.logado).toBe(true)
    expect(wrapper.vm.isAdmin).toBe(true)
  })

  it('handles malformed token gracefully', async () => {
    localStorage.setItem('logado', 'true')
    localStorage.setItem('token', 'not-a-jwt')
    const router = makeRouter('/')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.vm.logado).toBe(true)
    expect(wrapper.vm.isAdmin).toBe(false)
  })
})
