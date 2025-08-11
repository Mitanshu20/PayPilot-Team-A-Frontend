import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div>
      <footer className="bg-secondary fw-bold text-dark py-3  text-center">
          &copy; 2024 PayPilot. All rights reserved. |{" "}
          <Link to="/privacy-policy" className="text-dark">
            Privacy Policy
          </Link>
        </footer>
    </div>
  )
}

export default Footer
