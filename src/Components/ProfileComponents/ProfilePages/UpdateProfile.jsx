import React, { useContext, useState } from 'react'
import { contextAPI } from '../../Context'
import { __DB } from '../../../BackEnd/FireBase'
import {doc , setDoc} from 'firebase/firestore'
import toast from 'react-hot-toast'

const UpdateProfile = () => {

  let initialProfileData={
    fullName:'',
    age:"",
    dob:'',
    city:'',
    state:'',
    language:""
  }
let [profileData,setProfileData]=useState(initialProfileData)
let {fullName,age,dob,city,state,language}=profileData

let {authUserData} = useContext(contextAPI)
let{displayName, email, uid, photoURL} =
authUserData ||" ";

let handleChange=(event)=>{
  let{name,value}=event.target
  setProfileData({...profileData,[name]:value})
}

let handleSubmit= async (event)=>{
  event.preventDefault()
  console.log(profileData)
  // & WE WANT TO SEND THE VALUES IN THE DB
  let payload ={displayName, email, photoURL, ... profileData}
  await setDoc(doc(__DB,"user_Profile",uid),payload)
  console.log("Yes im working");
  setProfileData(initialProfileData)
  toast.success('Profile Updated')
  
}


  return (
    <section className='w-[50vw] h-[80vh] bg-secondary rounded-2xl shadow-blackAndGray px-8 pt-8'>
    <h2 className='text-2xl font-semibold text-accent'>Update Your Profile Details</h2>
    <form onSubmit={handleSubmit} className='grid grid-cols-2 gap-x-16 gap-y-10 pt-8'>
    {/* FullName */}
    <article className='flex flex-col gap-2 text-lg'>
      <label htmlFor='fname'>FullName:</label>
      <input id='fname' name='fullName' value={fullName} onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 py-1'/>
    </article>

    {/* age */}
    <article className='flex flex-col gap-2 text-lg'>
      <label htmlFor='age'>Age:</label>
      <input type='tel' id='age' name='age' value={age} onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 py-1'/>
    </article>

    {/* DOB */}
    <article className='flex flex-col gap-2 text-lg'>
      <label htmlFor='dob'>Date of Birth:</label>
      <input type='date' id='dob' name='dob' value={dob} onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 py-1'/>
    </article>

    {/* State */}
    <article className='flex flex-col gap-2 text-lg'>
      <label htmlFor='state'>State:</label>
      <input id='state' name='state' value={state} onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 py-1'/>
    </article>

    {/* City */}
    <article className='flex flex-col gap-2 text-lg'>
      <label htmlFor='city'>City:</label>
      <input id='city' name='city' value={city} onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 py-1'/>
    </article>

    {/* Language */}
    <article className='flex flex-col gap-2 text-lg'>
      <label htmlFor='language'>Native Language:</label>
      <input id='language' name='language' value={language} onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 py-1'/>
    </article>
    <button className='border focus:border-accent py-2 col-span-2 rounded-lg hover:bg-accent hover:text-primary font-bold tracking-wider cursor-pointer mt-4'>Update</button>

    </form>

    </section>
  )
}

export default UpdateProfile