import React from 'react'
import Header from '../Components/Header'
import Body from '../Components/body'
import { Outlet } from 'react-router-dom'

const Applayout = () => {
  return (
    <>
    <Header/>  
    <Outlet/> 
   </>
  )
}

export default Applayout