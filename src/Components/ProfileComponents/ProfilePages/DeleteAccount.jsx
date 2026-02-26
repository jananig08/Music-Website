import React, { useContext } from 'react'
import { contextAPI } from '../../Context'
import { deleteUser } from 'firebase/auth'
import toast from 'react-hot-toast'

const DeleteAccount = () => {
  let { authUserData } = useContext(contextAPI)
  let handleDelete = async (e) => {
    if (authUserData) {
      await deleteUser(authUserData)
      toast.success("Account deleted successfully!")
    }

  }
  return (
    <section className='w-[30vw] py-16 rounded-2xl bg-secondary flex flex-col gap-4 items-center shadow-blackAndGray' >
      <p className='font-bold'>Do you really want to delete your account?</p>
      <button onClick={handleDelete} className='px-8 py-2 bg-accent text-primary font-bold rounded-xl'>Yes</button>
    </section>
  )
}

export default DeleteAccount