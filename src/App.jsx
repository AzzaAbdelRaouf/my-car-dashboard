import React from 'react'
import{createBrowserRouter, RouterProvider}from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Dashboard from './pages/Dashboard/Dashboard'

const router = createBrowserRouter([
  {
    path: "/", element:<Layout />,children:[
      {index:true,element:<Dashboard />},
      {path:"dashboard",element:<Dashboard/>},
      {path:"*",element:<h2>NotFound</h2>},
      

    ]
  }
])

export default function App() {
  return (
    <RouterProvider router={router} />
  )
}
