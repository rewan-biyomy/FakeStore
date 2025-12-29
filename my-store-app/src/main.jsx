import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
// 1. استيراد الـ Provider من المكتبة
import { CartProvider } from 'react-use-cart'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 2. تغليف التطبيق بالكامل هنا */}
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>
)