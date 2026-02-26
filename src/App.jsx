import React from 'react'
import NavBarContainer from './Components/NavBarComponents/NavBarContainer'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

const App = () => {
  return (
    <section className='w-full text-white'>
      <Toaster/>
      <NavBarContainer/>
      <Outlet/>
    </section>
  )
}

export default App