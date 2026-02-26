import { onAuthStateChanged } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react'
import { __AUTH, __DB } from '../BackEnd/FireBase';
import { signOut } from 'firebase/auth';
import { collection, doc, getDocs, onSnapshot } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export let contextAPI=createContext()

const Context = (props) => {
    // ?Why: we are creaing this state for storing the userInfo provided by the onAuthStateChnages methods
    let [authUserData,setAuthUserData]=useState(null)
    console.log(authUserData);

    let [allAlbums,setAllAlbums]=useState([])
    console.log("This is the all album data:",allAlbums);

    let[albumSongs,setAlbumSongs]=useState([])
    let uploadOnCloudinary= async (e)=>{
        let file=e.target.files[0]    
        let formData=new FormData()
        formData.append("file",file)
        formData.append("upload_preset","musicWebsite")
        formData.append("cloud_name","drdygjknw")

        try {
            let cloudinaryResponse = await fetch("https://api.cloudinary.com/v1_1/drdygjknw/upload", {
             method: "POST",
             body: formData
         })
             let cloudinaryData = await cloudinaryResponse.json()
             return cloudinaryData.secure_url;
        
                } catch (error) {
                    console.error(error);
                }
    }

    let uid=authUserData?.uid || ""//!because initial value of the authUserData is null, this is the safe fallback
    
    let[authProfileData,setAuthProfileData]=useState(null)
    console.log("ProfileData",authProfileData);

    let fetchProfileData=()=>{
        return(
            onSnapshot(
                // ! 1st argument
                doc(__DB,"user_Profile",uid),
                // !2nd argument
                data=>{
                    setAuthProfileData(data.data())
                }
            )
        )
    }

    useEffect(()=>{
        if(!uid) return
        fetchProfileData()
    },[uid])

    let handleLogOut=(e)=>{
        signOut(__AUTH)
        console.log('Logout');
        toast.success('Logged Out Successfully')
      }
    

    // ! data from the db ❌:updated data ❌:real time updated data ✔
    // let getUpdatedData=()=>{
    //    return onAuthStateChanged(__AUTH,(userInfo)=>{
    //         console.log('userInfo',userInfo) 
    //         if(userInfo.emailVerified===true){
    //         setAuthUserData(userInfo)
    //         console.log("Condition is true,thats why we need to update the value of the authUserData with userInfo");
    //     }else{
    //         setAuthUserData(null)
    //         console.log("Condition is false,thats why we need to update the value of the authUserData with userInfo");
    //     }
    //     })
    // }
    // getUpdatedData()

    let getUpdatedData=onAuthStateChanged(__AUTH,(userInfo)=>{
        if(userInfo?.emailVerified===true){
            setAuthUserData(userInfo)
            window.localStorage.setItem('TOKEN',userInfo.accessToken)
        }else{
            setAuthUserData(null)
            window.localStorage.removeItem('TOKEN')
        }
    })
    useEffect(()=>{
        return ()=>getUpdatedData()
    },[])

    let fetchAllAlbums=async()=>{
        const albumCollection=collection(__DB,'albumData')
        const getAlbumDocs=await getDocs(albumCollection)
        const payload=getAlbumDocs.docs.map(
            album=>{
            return {...album.data(),id:album.id}
        }
    )
    setAllAlbums([...allAlbums,...payload])
    }
    useEffect(()=>{
        fetchAllAlbums()},[])
    

  return (
        <contextAPI.Provider value={{authUserData,handleLogOut,authProfileData,albumSongs,setAlbumSongs,uploadOnCloudinary,allAlbums}}>
            {props.children}
        </contextAPI.Provider>
  )
}

export default Context