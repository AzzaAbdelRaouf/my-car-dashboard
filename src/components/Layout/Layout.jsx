import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidbar from '../Sidbar/Sidbar'


export default function Layout() {
  return (
    <div className='relative flex flex-col lg:flex-row min-h-screen w-full bg-slate-100'>
        <Sidbar />
        <main className='flex-1 px-3 sm:px-6 overflow-y-auto min-w-0'>
          <Outlet/>
        </main>
    </div>
  )
}

