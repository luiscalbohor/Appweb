import { createApp } from 'vue'
import App from './App.vue'
// Si usas router, entonces:
import router from './router'

createApp(App).use(router).mount('#app')
