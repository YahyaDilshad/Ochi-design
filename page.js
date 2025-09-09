"use client"
import React,{useEffect} from 'react'
import Navbar from './Components/Navbar'
import Landingpage from './Components/Landingpage'
import Marque from './Components/Marque'
import About from './Components/About'
import Eye from './Components/Eye'
import Feature from './Components/Feature'
import Client from './Components/Client_review'
import Cards from './Components/Cards'
// import LocomotiveScroll from 'locomotive-scroll';
function page() {
  return (
    <div className='h-screen w-full bg-[#f1f1f1ad]'>
    <Navbar/>
    <Landingpage />
    <Marque />
    <About/>
    <Eye/>
    <Feature/>
    <Client />
    <Cards/>
    </div>
    
  )
}

export default page