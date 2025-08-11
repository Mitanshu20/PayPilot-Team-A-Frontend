import React from 'react'
import NavBarIndex from '../components/index/NavBarIndex'
import Footer from '../components/index/Footer'
import LandingContent from '../components/index/LandingContent'

const IndexPage = () => {
  return (
    <div style={{height:"83vh"}}>
      <NavBarIndex/>
      <div className='py-4'/>
      <div className='py-2'/>
      <LandingContent/>
      <Footer/>
    </div>
  )
}

export default IndexPage
