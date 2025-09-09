import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/login.vue'
import Dashboard from '../views/Dashboard.vue'
import MainLayout from '../layouts/MainLayout.vue'
import EmployeCreate from '../views/employes/addemploye.vue'
import EmployeList from '../views/employes/employeliste.vue'
import Notification from '../views/Notification.vue'
import settingRh from '../views/SettingRh.vue'
import employedetail from '../views/employes/employedetail.vue'
import demandeconges from '../views/conges/demandeconges.vue'
import demandelist from '../views/conges/demandelist.vue'
import congeslist from '../views/conges/congeslist.vue'
import presencelist from '../views/presence/presencelist.vue'
import addpresence from '../views/presence/addpresence.vue'
import organigramme from '../views/organigramme.vue'

const routes = [
  {
    path: '/',
    name: 'Login',
    component: Login
  },
  {
    path: '/dashboard',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: Dashboard
      }
    ]
  },
  {
    path: '/employes/creer',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'EmployeCreate',
        component: EmployeCreate
      }
    ]
  },
  {
    path: '/employes/liste',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'EmployeList',
        component: EmployeList
      }
    ]
  },
   {
    path: '/notification',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'Notification',
        component: Notification
      }
    ]
  },
   {
    path: '/settingRh',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'settingRh',
        component: settingRh
      }
    ]
  },
  {
    path: '/employes/detail/:id',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'employedetail',
        component: employedetail
      }
    ]
  },
  {
    path: '/demandeconges',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'demandeconges',
        component: demandeconges
      }
    ]
  },
  {
    path: '/demandelist',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'demandelist',
        component: demandelist
      }
    ]
  },
  {
    path: '/congeslist',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'congeslist',
        component: congeslist
      }
    ]
  },
    {
    path: '/presencelist',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'presencelist',
        component: presencelist
      }
    ]
  },
  {
    path: '/addpresence',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'addpresence',
        component: addpresence
      }
    ]
  },
    {
    path: '/organigramme',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'organigramme',
        component: organigramme
      }
    ]
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
