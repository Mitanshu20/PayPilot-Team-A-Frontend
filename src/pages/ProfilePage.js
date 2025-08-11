import React from 'react'
import NavBar from '../components/NavBar'
import ProfileComponent from '../components/profile/ProfileComponent'
import Footer from '../components/index/Footer'

const ProfilePage = () => {
  return (
    <div  style={{height:"100vh"}}>
      <NavBar />
      <div className='py-4' />
      <ProfileComponent/>
      <Footer/>
    </div>
  )
}

export default ProfilePage
