import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './styles/tokens.css'
import './styles/main.css'

const app = createApp(App)
const githubLintGateTestUnusedVariable = true

app.use(router)

app.mount('#app')
