import React, { useContext } from 'react'
import { useLocation } from 'react-router-dom'
import { addAlbumContext } from '../../SongContext';
import toast from 'react-hot-toast';

const AlbumDetails = () => {
  let stateData = useLocation();
  let album = stateData.state; // ! it returns array
  // ! destructure the object
  let {
    albumActors,
    albumDescription,
    albumLanguage,
    albumName,
    albumReleaseDate,
    albumThumbnail,
    allSongsData
  } = album

  let {setAudioPlayerData,setSongIndex,isPlaying,setIsPlaying}=useContext(addAlbumContext)
   let handleSetAudioPlayerData=(index)=>{
    setSongIndex(index)
    setIsPlaying(true)
    setAudioPlayerData(allSongsData)
    toast.success("Enjoy the music")
   }

  return (
    <section className='w-full  px-8'>
      <header className='w-full h-[35vh] bg-secondary flex items-center
    justify-center pl-6 rounded-lg '>

        <article className='h-full w-[30%] flex items-center justify-center'>
          <img src={albumThumbnail} className=' w-[70%] h-[90%] rounded-lg' />
        </article>

        <aside className='font-serif w-[70%] pr-6'>
          <p className='text-7xl mb-5 font-serif  text-accent'>
            {albumName}</p>
          <p className='pl-3'> By : {albumActors}.</p>
          <p className='text-[1rem] pl-3'>{albumDescription.split(".")[0]}. </p>
          <p className='pl-3'> Released on " {albumReleaseDate} " in {albumLanguage}.</p>
        </aside>
      </header>


      <section className=' w-full  grid grid-cols-4 text-2xl py-10'>
        <article className=' flex justify-start gap-10 px-6  '>
          <p className='text-center  w-[20%] font-serif'>#</p>
          <p className='text-center font-serif'>Track</p>
        </article>
        <p className='text-start pl-6 font-serif'>Song Name </p>
        <p className='text-center font-serif'>Singer's Name</p>
        <p className='text-center font-serif'>play/pause</p>
      </section>

      <section className='flex flex-col gap-6 '>
        {
          allSongsData && allSongsData.length > 0 &&
          allSongsData.map((song, index) => {
            return (
              <section className=' w-full  grid grid-cols-4 text-2xl py-5 border border-secondary items-center hover:bg-secondary rounded-md '>
                <article className=' flex justify-start gap-10 px-6  items-center '>
                  <p className='text-center w-[20%] font-serif'>{index + 1}.</p>
                  <img src={song.songThumbnail} className='w-20' />
                </article>
                <p className='text-start pl-6 font-serif'>{song?.songName}  </p>
                <p className='text-center font-serif'>{song?.songSingers}</p>
                <p className='text-center cursor-pointer font-serif ' 
                // ! we are using the call back function this time because we are calling the function with arguments and for this we need to call the function if we call the function directly,it will not give u the correct answer,because we want to call this function when any user click on the button, so we need to pass the call back function whenever any user click on this button that callback function whwenver ay user click on this button that callback function we call  automatically that contains the calling statement that means handlSetAudioPlayerData function we call automatically
                onClick={()=>handleSetAudioPlayerData(index)}>Play</p>
              </section>
            )
          })
        }
      </section>

    </section>
  )
}

export default AlbumDetails