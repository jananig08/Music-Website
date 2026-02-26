import { useContext } from "react"
import { contextAPI } from "../Context"
import { Navigate } from "react-router-dom"

const PrivateRouters = (props) => {
  let {authUserData}=useContext(contextAPI)
  if(authUserData!==null&& window.localStorage.getItem('TOKEN')){
    return<> {props.children} </>
  }else{
    Navigate('/login')
  }
}

export default PrivateRouters