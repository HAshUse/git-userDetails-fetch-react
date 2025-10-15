import React, { useEffect } from 'react'
import Home from './components/Home'
import Git from './components/git'
import ViewUsers from './components/viewUser'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import { useState } from 'react'

const router = createBrowserRouter(
  [
    {
      path:'/',
      element:<Home />
    },
    {
      path:"/Git",
      element: <Git />
    },
    {
      path:`/ViewUsers/:username`,
      element: <ViewUsers />
    }
  ]
)



export default function App() {

  return (
    <div>
      <h1>🚀 Github User Explorer</h1>
      <RouterProvider router={router}/>
    </div>
  )
}
