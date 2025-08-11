import React, { useEffect, useState } from 'react';
import { RouterProvider } from 'react-router-dom';

import router from './routes/Routes';
// import SupportButton from './pages/SupportButton'
import ReloadModal from './components/ReloadModal'; // Import the ReloadModal component
import { isAuthenticated, getAuthenticatedUser } from './service/auth'; // Import authentication services

function App() {
  const [showModal, setShowModal] = useState(false); // State to control modal visibility

  // Effect to check session expiration and trigger the modal if necessary
  useEffect(() => {
    const checkSession = () => {
      // Check if the user is not authenticated but there's still an authenticated user
      if (!isAuthenticated() && getAuthenticatedUser()) {
        setShowModal(true); // Trigger the modal
      }
    };

    // Call the checkSession function immediately and set it on an interval
    checkSession();
    const interval = setInterval(checkSession, 1000); // Check every 1 seconds
    // Clean up the interval on unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      {/* Render the ReloadModal when the session expires */}
      {showModal && <ReloadModal setShowModal={setShowModal} />}
      
      {/* Render the router */}
      <RouterProvider router={router} />
      
      {/* <SupportButton /> */}
    </div>
  );
}

export default App;

