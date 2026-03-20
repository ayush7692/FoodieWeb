import { useEffect, useState } from "react"
import {CDN_URL,LOGO_URL } from "../Utils/constData"
import { Link } from "react-router-dom"

function Header() {
    const[btn,setbtn] = useState("Login")


  return (
   <div className='sticky top-0 w-full h-23 flex justify-between  border-gray-500 px-4 rounded-xl shadow-md shadow-gray-300 bg-[#faf5ef] z-20'>
    <div className='flex flex-col items-center'>
        <img className='w-19 h-14 p-1 mt-1' src='src\assets\app-logo.png' alt="logo" />
        <h4 className="p- text-sm font-semibold">Foodie Life</h4>
    </div>
    <div className='flex items-center justify-center pr-7'>
        <ul className="flex gap-14 text-lg cursor-pointer text-gray-750">
            <li><Link  to="/">Home</Link></li>
            <li><Link  to="/About">About</Link></li>
            <li><Link  to="/Contact">Contact</Link></li>
            <li><Link  to="/Cart">Cart</Link></li>
            <button className="text-red-400 cursor-pointer hover:text-red-600 " onClick={()=>{
                btn==="Login" ? setbtn("Logout") : setbtn("Login")
            }}>
                {btn}
            </button>

        </ul>
    </div>
   </div>
  )
}

export default Header


