import React, { useContext } from 'react'
import { contextAPI } from '../../Context'
import { NavLink } from 'react-router-dom'

const Albums = () => {
    let { allAlbums } = useContext(contextAPI)
    console.log(allAlbums);
    return (
        <section className='bg-primary w-full px-12 flex flex-wrap gap-12'>
            {
                allAlbums && allAlbums.length > 0 && allAlbums.map((album, index) => {
                    return (
                        <NavLink to={`/album/${album?.id}`} state={album} className='h-[35vh] w-[15vw] bg-secondary shadow-blackAndGray rounded-2xl pt-5 album'>
                        <section className='w-[80%] h-[70%] m-auto relative rounded-2xl overflow-hidden text-white'>
                                <section className='absolute inset-0 bg-primary opacity-0 hover:opacity-60 cursor-pointer '></section>
                                <img src={album?.albumThumbnail} className='rounded-2xl w-full h-full' />
                            </section>
                            <h2 className='text-center text-lg font-semibold mt-4 text-white '>{album?.albumName}</h2>
                        </NavLink>
                    )
                })
            }
        </section>
    )
}

export default Albums