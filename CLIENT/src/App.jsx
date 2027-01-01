import { Routes, Route , Navigate } from "react-router";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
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
            <Route path="/" element = {isAuthenticated ? <Home></Home> : <Navigate to="/signup"></Navigate>}></Route>
            <Route path="/login" element = {isAuthenticated ? <Navigate to = "/"></Navigate>: <Login></Login> }></Route>
            <Route path="/signup" element = {isAuthenticated ? <Navigate to="/"></Navigate> : <Signup></Signup>}></Route>
        </Routes>
    </>
  )
}