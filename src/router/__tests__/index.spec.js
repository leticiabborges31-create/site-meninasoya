import { describe, it, expect, beforeEach } from 'vitest'
import { createRouter, createMemoryHistory } from 'vue-router'

function createTestRouter() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: { template: '<div>Home</div>' } },
      { path: '/admin', name: 'admin', component: { template: '<div>Admin</div>' } },
      { path: '/painel', name: 'painel', component: { template: '<div>Painel</div>' } },
      { path: '/painel-admin', name: 'painel-admin', component: { template: '<div>PainelAdmin</div>' } },
      { path: '/cadastro', name: 'cadastro', component: { template: '<div>Cadastro</div>' } },
      { path: '/parceria', name: 'parceria', component: { template: '<div>Parceria</div>' } },
      { path: '/coordenacao', name: 'coordenacao', component: { template: '<div>Coordenacao</div>' } },
      { path: '/atividades', name: 'atividades', component: { template: '<div>Atividades</div>' } },
      { path: '/atividade/:id', name: 'atividade', component: { template: '<div>Atividade</div>' } }
    ]
  })

  router.beforeEach((to, from, next) => {
    const logado = localStorage.getItem('logado')
    if ((to.path === '/painel' || to.path === '/painel-admin') && logado !== 'true') {
      next('/admin')
    } else {
      next()
    }
  })

  return router
}

describe('router auth guard', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('redirects /painel to /admin when not logged in', async () => {
    const router = createTestRouter()
    await router.push('/painel')
    await router.isReady()
    expect(router.currentRoute.value.path).toBe('/admin')
  })

  it('redirects /painel-admin to /admin when not logged in', async () => {
    const router = createTestRouter()
    await router.push('/painel-admin')
    await router.isReady()
    expect(router.currentRoute.value.path).toBe('/admin')
  })

  it('allows /painel when logged in', async () => {
    localStorage.setItem('logado', 'true')
    const router = createTestRouter()
    await router.push('/painel')
    await router.isReady()
    expect(router.currentRoute.value.path).toBe('/painel')
  })

  it('allows /painel-admin when logged in', async () => {
    localStorage.setItem('logado', 'true')
    const router = createTestRouter()
    await router.push('/painel-admin')
    await router.isReady()
    expect(router.currentRoute.value.path).toBe('/painel-admin')
  })

  it('allows public routes without login', async () => {
    const router = createTestRouter()

    await router.push('/')
    expect(router.currentRoute.value.path).toBe('/')

    await router.push('/parceria')
    expect(router.currentRoute.value.path).toBe('/parceria')

    await router.push('/coordenacao')
    expect(router.currentRoute.value.path).toBe('/coordenacao')

    await router.push('/atividades')
    expect(router.currentRoute.value.path).toBe('/atividades')
  })
})
