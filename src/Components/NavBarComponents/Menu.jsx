import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { contextAPI } from '../Context'
import { signOut } from 'firebase/auth'
import { __AUTH } from '../../BackEnd/FireBase'

const Menu = () => {
  // ~How can we use the value of Context
  let {authUserData,handleLogOut,authProfileData}=useContext(contextAPI)
  console.log("menu component:",authUserData);

  
  return (
    <section className='flex gap-4'>
        <NavLink to='/' className='px-3 py-1  rounded-md hover:bg-blue-600 hover:scale-110'>Home</NavLink>
        {
          authProfileData?.isAdmin===true &&
          <NavLink to='/addAlbum' className='px-3 py-1  rounded-md hover:bg-blue-600 hover:scale-110'>Admin</NavLink>
        }
        {
          authUserData===null?
          <>
          <NavLink to='/login' className='px-3 py-1  rounded-md  hover:bg-blue-600 hover:scale-110'>Login</NavLink>
          <NavLink to='/register' className='px-3 py-1  rounded-md  hover:bg-blue-600 hover:scale-110'>Register</NavLink>
          </>
        :
        <>
          <NavLink to='/profile' className='px-3 py-1 rounded-md hover:bg-blue-600 hover:scale-110'>Profile</NavLink>
          <button onClick={handleLogOut} className=' rounded-md px-3 py-1 hover:scale-110 cursor-pointer border-secondary hover:border-accent '>Logout</button>
        </>
        }
    </section>
  )
}

export default Menu