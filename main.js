
// #ifndef VUE3
import Vue from 'vue'
import App from './App'

Vue.config.productionTip = false

App.mpType = 'app'
const key=PVc93Yatc7jbcwatA1imdjCwC3umcuxMf8GUAoq8kkkw4UL9xGnR1H6b0xJ08EA7LaFjcEZ-Lls2e43nptHvtA
const app = new Vue({
    ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
import App from './App.vue'
export function createApp() {
  const app = createSSRApp(App)
  return {
    app
  }
}
// #endif