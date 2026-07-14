import React, { useEffect } from 'react'
import Navbar from '../Component/Navbar/Navbar'
import MainBanner from '../Component/Main/MainBanner'
import Products from '../Component/Productus/Products'
import Mid from '../Component/Mid/Mid'
import Offerpro from '../Component/Offerpro/Offerpro'
import Footer from '../Component/Footer/Footer'
import { useNavigate } from 'react-router-dom'


function Home() {

  const navigate = useNavigate();

  

  return (
    <div className='home'>
      <Navbar />
      <MainBanner />
      <Products />
      <Mid />
      <Offerpro />
      <Footer />
    </div>
  )
}

export default Home
