import React, { useContext } from 'react'
import { FaEdit } from "react-icons/fa";
import { contextAPI } from '../../Context';
import { TbPhotoEdit } from "react-icons/tb";
import { NavLink } from 'react-router-dom';


const Profile = () => {
  let {authUserData,authProfileData}=useContext(contextAPI)
  // console.log("AuthUserData in profile",authUserData);
  console.log("AuthProfileData:",authProfileData);
  return (
    <section className='bg-secondary shadow-blackAndGray w-[40%] h-[80vh] rounded-md overflow-hidden '>
      <header className='w-full h-[22vh] flex gap-6 items-center  bg-accent  text-primary pl-4 shadow-blackAndBlue relative'>
      <NavLink to='/profile/updateProfile' className='absolute right-3 top-3 text-2xl'><FaEdit /></NavLink>
      <article className='relative'>
      <NavLink to='/profile/updateProfilePhoto' className='absolute right-0 top-3 text-2xl px-1 py-1 bg-white rounded-full'><TbPhotoEdit /></NavLink>
      <img src={authUserData?.photoURL} alt='userProfile img' className='w-[8rem]  h-[8rem] rounded-full border border-primary'/>
      </article>
      
      <aside>
        <h2 className='text-3xl font-semibold'>{authUserData?.displayName}</h2>
        <p>{authUserData?.email}</p>
      </aside>
      </header>
      <article className='min-h-[38vh] relative px-8 flex flex-col justify-center items-center gap-4'>
      {
        authProfileData ? 
        <article className='w-full h-full grid grid-cols-2 gap-10 pt-8'>
          <section className='pl-15 py-3 text-white border border-accent rounded-xl'>
          <p>FullName:</p>
            <p>{authProfileData?.fullName}</p>
          </section>
          <section className='pl-15 py-3 text-white border border-accent rounded-xl'>
          <p>Age:</p>
            <p>{authProfileData?.age}</p>
          </section>
          <section className='pl-15 py-3 text-white border border-accent rounded-xl'>
          <p>Date of Birth:</p>
            <p>{authProfileData?.dob}</p>
          </section>
          <section className='pl-15 py-3 text-white border border-accent rounded-xl'>
          <p>State:</p>
            <p>{authProfileData?.state}</p>
          </section>
          <section className='pl-15 py-3 text-white border border-accent rounded-xl'>
          <p>City:</p>
            <p>{authProfileData?.city}</p>
          </section>
          <section className='pl-15 py-3 text-white border border-accent rounded-xl'>
          <p>Language:</p>
            <p>{authProfileData?.language}</p>
          </section>
        </article>
        :
        <>
        <img src='https://res.cloudinary.com/drdygjknw/image/upload/v1743492088/Profile404_y6swpd.png' alt='404 PROFILE DATA NOT FOUND ' className='w-1/2'/>
        <p className='text-lg font-semibold'>Profile Data Not Found</p>
        </>
      }
        
      </article>
    </section>
  )
}

export default Profile