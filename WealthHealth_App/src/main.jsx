import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/App.jsx'
import { ConfigProvider } from 'antd'
import { antTheme } from './Utils/Theme'
import { Provider } from 'react-redux'
import { store } from '@/App/store.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ConfigProvider theme={antTheme}>
        <App />
      </ConfigProvider>
    </Provider>
  </StrictMode>,
)
