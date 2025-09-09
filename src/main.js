import { createApp } from 'vue'
import './style.css'
import './assets/main.css'
import App from './App.vue'
import * as lucide from 'lucide-vue-next'
import { Motion } from '@motionone/vue'
import { createPinia } from 'pinia'

import router from './router'

const pinia = createPinia()
const app = createApp(App)
for (const [key, component] of Object.entries(lucide)) {
  app.component(key, component)
}
app.component('Motion', Motion)
app.use(router)
app.use(pinia)
app.mount('#app')


