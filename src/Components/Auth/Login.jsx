import React, { useState } from 'react'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { __AUTH } from '../../BackEnd/FireBase';
import {signInWithEmailAndPassword} from 'firebase/auth';
import { NavLink, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Login = () => {
  let initialLoginFormData = {
    email: '',
    password: '',
  }
  // ! step - 02 : create a state
  let [loginFormData, setLoginFormData] = useState(initialLoginFormData)

  let [eyeIconVisibility, setEyeIconVisibility] = useState(false)

  let handleEyeIconVisibility = (event) => {
    setEyeIconVisibility(!eyeIconVisibility)
  }


  // ! destructuring
  let {email, password } = loginFormData

  // ! step - 03 : link input with state { add the value attribute in the input field with the same keyname of the loginFormData } and provide name attribute in the input fields with the same keyname of the loginFormData as a value of the name of attribute

  // ! attach the onChange function in all the input fields  && make a handleChange function


  let handleChange = (event) => {
    let { name, value } = event.target
    setLoginFormData({ ...loginFormData, [name]: value })
  }

  let navigate=useNavigate()

  // ! handleSubmit attach and create
  let handleSubmit = async (event) => {
    event.preventDefault()
    console.log(loginFormData)
    setLoginFormData(initialLoginFormData)
    // ! what we want ? : create user with email and password
    // todo : answer =t signInWithEmailAndPasswordt, this is the method provided by the firebase
    let userData = await signInWithEmailAndPassword(__AUTH, email, password)
    console.log(userData.user)
    navigate('/')
    toast.success('Logged in successfully')
    
  }
  return (
    <section className='w-full bg-primary h-[90vh] flex  justify-center items-center'>

      <form onSubmit={handleSubmit}
        className='shadow-blackAndGray px-12  rounded-md  bg-secondary flex flex-col w-[30vw]
      h-[70vh] gap-6 justify-center'>

        <h2 className='text-3xl font-bold'>Login Form</h2>
        <article className='flex flex-col gap-2'>
          <label htmlFor='email' >Email:</label>
          <input id='email' type='email' name='email' value={email} className='border-1 py-1 pl-1 rounded-md' onChange={handleChange} />
        </article>

        <article className='flex flex-col gap-2'>
          <label htmlFor='password' >Password:</label>
          <section className='border-1 flex justify-between items-center gap-2 rounded-md px-2'>
            <input id='password'

              type={
                eyeIconVisibility == true ? 'text' : 'password'
              }

              name='password' value={password}
              className=' outline-0 py-1 pl-1 rounded-md w-[75%] ' onChange={handleChange} />
            <span onClick={handleEyeIconVisibility}
              className=' text-2xl'>
              {
                eyeIconVisibility == true ? <FaEye /> : <FaEyeSlash />
              }
            </span>
          </section>
        </article>

        <NavLink to='/forgotPassword' className={'hover:underline hover:underline-offset-2'}>
          Forgot Password?
        </NavLink>

        <center><button className=' py-2 rounded-lg bg-accent text-primary w-20  hover:bg-slate-500 ' onChange={handleChange}>Login</button></center>
      </form>
    </section>
  )
}

export default Login