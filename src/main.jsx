import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import router from '@/router.js'
import './index.css'

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} fallbackElement={<h2>Loading...</h2>} />
)
