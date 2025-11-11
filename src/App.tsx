import { RouterProvider } from 'react-router-dom'
import { Suspense } from 'react'
import './App.css'
import router from './routes'

function App() {

  return (
    <Suspense fallback={null}>
      <RouterProvider router={router}  />
    </Suspense>
  )
}

export default App
