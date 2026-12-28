import { Routes, Route } from "react-router";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Home from "./Pages/Home";

export default function App(){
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