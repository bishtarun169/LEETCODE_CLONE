import { Routes, Route } from "react-router";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Home from "./Pages/Home";
import { checkAuth  } from "./slices/authSlice";
import { useEffect } from "react";
import { useSelector , useDispatch } from "react-redux";

export default function App(){
  
  const {isAuthenticated} = useSelector((state)=> state.authSlice) ; 
  const dispatch = useDispatch() ; 

  useEffect(()=>{
    dispatch(checkAuth()) ;
  },[dispatch]) ; //since i want it to work only once when the user visits the site so that already logged in user easily gets logged in and new user moves to home page
  //thereby in dependency array i have put a constant 
  
  return (
    <>
        <Routes>
            <Route path="/" element = {<Home></Home>}></Route>
            <Route path="/login" element = {<Login></Login>}></Route>
            <Route path="/signup" element = {<Signup></Signup>}></Route>
        </Routes>
    </>
  )
}