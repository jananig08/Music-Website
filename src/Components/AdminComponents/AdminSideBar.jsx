import React from 'react'
import { NavLink } from 'react-router-dom'

const AdminSideBar = () => {
  return (
    <section className='w-[16%] border-r-2 border-r-accent flex flex-col gap-4 items-center bg-primary '>
        <NavLink to='/addAlbum' className={'border w-[80%] py-2 rounded-md text-center text-lg font-semibold mt-12'}>Add Album</NavLink>
    </section>
  )
}

export default AdminSideBar