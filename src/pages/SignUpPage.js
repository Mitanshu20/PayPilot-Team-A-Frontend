/**
 * SignUpPage - Component for rendering the sign-up page.
 * 
 * Author: Harish A
 * Date Created: 06-09-2024
 * 
 * This component displays the main heading "PayPilot" and includes the SignUpComponent
 * to render the user registration form.
 */

import React from 'react';
import SignUpComponent from '../components/signUp/SignUpComponent';
import NavBarIndex from '../components/index/NavBarIndex';
import Footer from '../components/index/Footer';

const SignUpPage = () => {
  return (
    <div style={{height:"100vh"}}>
      {/* <h1 className='mx-5 my-5'>PayPilot</h1>  Main heading for the page */}
      <NavBarIndex/>
      <div className='py-4'/>
      <SignUpComponent/>  {/* Render the SignUpComponent to display the sign-up form */}
      <Footer/>
    </div>
  );
};

export default SignUpPage;
