import React, { useState } from 'react'
import { sendPasswordResetEmail } from 'firebase/auth'
import { __AUTH } from '../../BackEnd/FireBase'
import { NavLink, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const ForgotPassword = () => {
    let [email, setEmail] = useState()
    let handleChange = (event) => {
        setEmail(event.target.value)
    }

    let navigate=useNavigate()

    let handlesubmit = async (event) => {
        event.preventDefault()
        console.log(email);
        await sendPasswordResetEmail(__AUTH,email)
        setEmail('')
        navigate('/login')
        toast.success('Link has been sent!')
    }

    return (
        <section className='w-full flex h-[90vh] justify-center items-center bg-primary '>
            <form onSubmit={handlesubmit} className='px-12 py-12 flex flex-col gap-6 bg-secondary  shadow-blackAndGray rounded-md'>
                <h2 className='text-center text-2xl font-bold'>Reset Your Password here</h2>
                <article className='flex flex-col gap-3'>
                    <label htmlFor='email'>Registered Email:</label>
                    <input type='email' id='email' name='email' value={email} onChange={handleChange} className='border-1 rounded-sm' />
                    <NavLink to={'/login'} className={'hover:underline hover:underline-offset-2'}>Continue with Login</NavLink>
                </article>
                <center><button className='borer-1 py-2 rounded-md w-20 bg-accent hover:bg-slate-500 text-white'>Submit</button></center>
            </form>
        </section>
    )
}

export default ForgotPassword