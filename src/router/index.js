import { createRouter, createWebHistory } from 'vue-router'
import { isTokenValid, getAuthorities, clearAuth } from '../service/auth'

import HomeView from '../views/HomeView.vue'
import Admin from '../views/Login.vue'
import Painel from '../views/Painel.vue'
import PainelAdmin from '../views/PainelAdmin.vue'
import Cadastro from '../views/Cadastro.vue'
import Parceria from '../views/Parceria.vue'
import Coordenacao from '../views/Coordenacao.vue'
import AtividadeLista from '../views/AtividadeLista.vue'
import AtividadeDetalhe from '../views/AtividadeDetalhe.vue'

const router = createRouter({
  history: createWebHistory(),

  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/admin', name: 'admin', component: Admin },
    { path: '/cadastro', name: 'cadastro', component: Cadastro },
    { path: '/painel', name: 'painel', component: Painel, meta: { requiresAuth: true } },
    { path: '/painel-admin', name: 'painel-admin', component: PainelAdmin, meta: { requiresAuth: true, requiresAdmin: true } },
    { path: '/parceria', name: 'parceria', component: Parceria },
    { path: '/coordenacao', name: 'coordenacao', component: Coordenacao },
    { path: '/atividades', name: 'atividades', component: AtividadeLista },
    { path: '/atividade/:id', name: 'atividade', component: AtividadeDetalhe }
  ]
})

router.beforeEach((to, from, next) => {
  if (!to.meta.requiresAuth) return next()

  if (!isTokenValid()) {
    clearAuth()
    return next("/admin")
  }

  if (to.meta.requiresAdmin && !getAuthorities().includes('ADMIN')) {
    return next("/painel")
  }

  next()
})

export default router