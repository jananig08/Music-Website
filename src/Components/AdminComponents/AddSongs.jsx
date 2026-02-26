import React, { use, useContext, useState } from 'react'
import { contextAPI } from '../Context'
import toast from 'react-hot-toast'

const AddSongs = () => {
  let iniitalSongData={
    songName:'',
    songUrl:'',
    songSingers:'',
    songThumbnail:'',
    songMusicDirector:''
  }

  let[song,setSong]=useState(iniitalSongData)
  let{
    songName,
    songSingers,
    songMusicDirector
  }={song}

  let{albumSongs,setAlbumSongs,uploadOnCloudinary}=useContext(contextAPI)


  let handleChange=async (e)=>{
    let{name,value,type}=e.target
    if(type==="file"){
      // &Handle file input change
      toast("Please Wait..",{icon:"⏳"})
      const uploadedFileURL=await uploadOnCloudinary(e)
      setSong({...song,[name]:uploadedFileURL})
      toast.success("File added Successfully")
    }else{
      // & Handle other input field
      setSong({...song,[name]:value})
    }
  }
    let handleSubmit=(e)=>{
        e.preventDefault()
        console.log(song);
        setAlbumSongs([...albumSongs,song])
    }
  return (
    <section className='bg-secondary w-[90%] p-10'>
        <h2 className='text-2xl text-accent underline underline-offset-4'>Add Album Details here...</h2>
        <form onSubmit={handleSubmit} className='w-ful grid grid-cols-3 gap-x-24 gap-y-20 mt-12'>
            <article className='flex flex-col gap-2 text-lg'>
            {/* songName */}
                <label htmlFor='songName'>Song Name:</label>
                <input name='songName' value={songName} id='songName' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
            </article>
            {/* songsingers */}
            <article className='flex flex-col gap-2 text-lg'>
                <label htmlFor='songSingers'>Song Singers:</label>
                <input name='songSingers' value={songSingers} id='songSingers' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
            </article>
            {/* songMusicdirector */}
            <article className='flex flex-col gap-2 text-lg'>
                <label htmlFor='songMusicDirector'>Song Music Director:</label>
                <input name='songMusicDirector' value={songMusicDirector} id='songMusicDirector' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
            </article>
            {/* songthumbnail */}
            <article className='flex flex-col gap-2 text-lg'>
                <label htmlFor='songThumbnail'>Song Thumbnail:</label>
                <input type='file' name='songThumbnail' id='songThumbnail' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
            </article>
            {/* songUrl */}
            <article className='flex flex-col gap-2 text-lg'>
                <label htmlFor='songUrl'>Song URL:</label>
                <input type='file' name='songUrl' id='songUrl' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
            </article>
            
            <article className='flex justify-center py-2'>
                    <button className='px-10 text-2xl bg-accent text-primary font-extrabold tracking-wider font-serif rounded-xl'>Add Songs</button>
                </article>
        </form>
    </section>
  )
}

export default AddSongs