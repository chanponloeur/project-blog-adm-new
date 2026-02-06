
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import BaseButton from './components/ui/base/BaseButton.vue'
import BaseInput from './components/ui/base/BaseInput.vue'
import BaseTable from '@/components/ui/base/BaseTable.vue'
import BaseModel from './components/ui/base/BaseModel.vue'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.component('BaseButton', BaseButton)
app.component('BaseInput', BaseInput)
app.component('BaseTable', BaseTable)
app.component('BaseModel', BaseModel)

app.mount('#app')
