import React, { useState } from 'react'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { __AUTH } from '../../BackEnd/FireBase';
import {sendEmailVerification, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Register = () => {
  let initialRegisteredUserDetails={
    username:'',
    email:'',
    password:'',
    confirmPassword:''
  }
  // ~Step01:create a state

  let [registerFormData,setRegisterFormData]=useState(initialRegisteredUserDetails)

  let [eyeIconVisibility,setEyeIconVisibility]=useState(false)

  let handleEyeIconVisibility=(event)=>{
    setEyeIconVisibility(!eyeIconVisibility)
  }
  // ~Step 02:destructuring
  let {username,email,password,confirmPassword}=registerFormData
  // ~Step 03:Link input with state{add the value attirbute in the input firld with same keyname of the registerFormData} and provide name attribute in the input fields with the same keyname of the registerFormData as a value of the name of attribute
  // ~Step04:Attach handleChange

  let handleChange=(event)=>{
    let{name,value}=event.target
    setRegisterFormData({... registerFormData,[name]:value})
  }

  let navigate=useNavigate()

  let handleSubmit=async(event)=>{
    event.preventDefault()
    console.log(registerFormData);
    setRegisterFormData(initialRegisteredUserDetails)

    // !what we want?: create user with email and pasword
    // todo:ans=>createUserWithEmailAndPassword, thhis is the method provided by the firebase

    let userData=await createUserWithEmailAndPassword(__AUTH,email,password)
    console.log(userData);

    await updateProfile(userData.user,{
      displayName:username,
      photoURL:'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
    })

    await sendEmailVerification(userData.user)
    navigate('/login')
    toast.success('Registered Successfully')
  }
  return (
    <section className='w-full bg-primary h-[90vh] flex justify-center items-center'>
    
    <form  onSubmit={handleSubmit} className='shadow-blackAndGray px-12 rounded-md bg-secondary flex flex-col gap-2 w-[30vw] h-[80vh] justify-center'>
    <h2 className='text-3xl font-bold '>Register Form</h2>
      <article className='flex flex-col gap-2'>
        <label htmlFor='username'>Username:</label>
        <input id='username' name='username' value={username}
        className='border-1 py-1 pl-1 rounded-md' onChange={handleChange}/>
      </article>
      <article className='flex flex-col gap-2'>
        <label htmlFor='email'>Email:</label>
        <input id='email' type='email'  name='email' value={email} className='border-1 py-1 pl-1 rounded-md' onChange={handleChange}/>
      </article>
      <article className='flex flex-col gap-2'>
        <label htmlFor='password'>Password:</label>
        <section className='border-1 flex justify-between items-center gap-2 rounded-md px-2'>
        <input id='password' type={eyeIconVisibility==true? 'text':'password'} name='password' value={password} className='outline-0 py-1 pl-1 rounded-md w-[75%]' onChange={handleChange}/>
        <span onClick={handleEyeIconVisibility} className='text-xl'>
        {
          eyeIconVisibility==true ? <FaEye /> : <FaEyeSlash />
        }

        </span>
        </section>
      </article>
      <article className='flex flex-col gap-2'>
        <label htmlFor='confirmPassword'>Confirm Password:</label>
        <section className='border-1 flex justify-between items-center gap-2 rounded-md px-2'>
        <input id='confirmPassword' type={eyeIconVisibility==true? 'text':'password'} name='confirmPassword' value={confirmPassword} className='outline-0 py-1 pl-1 rounded-md' onChange={handleChange}/>
        <span onClick={handleEyeIconVisibility} className='text-xl'>
        {
          eyeIconVisibility==true ? <FaEye /> : <FaEyeSlash />
        }

        </span>
        </section>
     </article>
      <center><button className=' py-2 rounded-lg bg-accent  text-primary w-20 hover:bg-slate-500'onChange={handleChange}>Register</button></center>

    </form>

    </section>
  )
}

export default Register