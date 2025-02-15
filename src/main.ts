import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './assets/main.css'

import Dashboard from './views/Dashboard.vue'
import AddRecord from './views/AddRecord.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Dashboard },
    { path: '/add-record', component: AddRecord },
  ],
})

const app = createApp(App)
app.use(router)
app.mount('#app')
