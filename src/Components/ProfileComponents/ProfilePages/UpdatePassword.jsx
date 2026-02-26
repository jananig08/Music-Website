import React, { useContext, useState } from 'react'
import { contextAPI } from '../../Context'
import { updatePassword } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { FaEyeSlash } from "react-icons/fa";
import { ImEye } from "react-icons/im";


const UpdatePassword = () => {
    let [newPassword, setNewPassword] = useState('')
    let { authUserData } = useContext(contextAPI)
    let navigate=useNavigate()
    const [eyeIconVisibility, setEyeIconVisibility] = useState(false);

    const handleEyeIconVisibility = () => {
        setEyeIconVisibility(!eyeIconVisibility);
    }

    let handleSubmit = async (e) => {
        e.preventDefault()
        if (newPassword.trim()) {
            try {
                await updatePassword(authUserData, newPassword)
                navigate('/profile')
                toast.success("Password updated successfully!")
            } catch (error) {
                console.log("Error:",error)
            }
        }else{
            toast.error("Enter valid email")
        }
        
    
    }

    return (
        <section className='flex justify-center items-center h-[90vh] w-full text-light'>
            <form onSubmit={handleSubmit} className='w-[30vw] bg-secondary flex flex-col items-center gap-6 justify-center px-10 py-8 rounded-xl'>
                <h2 className='text-2xl font-bold mb-4'>Update Your Password</h2>
                
                <section className='border-1 flex justify-between items-center gap-2 rounded-md px-2 w-[80%]'>
                    <input
                        id='password'
                        type={eyeIconVisibility ? 'text' : 'password'}
                        name='password'
                        value={newPassword}
                        className='outline-0 py-1 pl-1 rounded-md w-full'
                        onChange={(e) => setNewPassword(e.target.value)}
                    />
                    <span onClick={handleEyeIconVisibility} className='text-2xl cursor-pointer'>
                        {eyeIconVisibility ? <ImEye /> : <FaEyeSlash />}
                    </span>
                </section>

                <button type="submit" className='px-8 py-2 bg-accent text-primary font-bold rounded-xl'>
                    Update
                </button>
            </form>
        </section>

    )
}

export default UpdatePassword