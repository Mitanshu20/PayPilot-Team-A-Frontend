// src/pages/SupportButton.js
import React, { useState } from 'react';
import { Button } from 'react-bootstrap';
import Chatbox from './Chatbox';
import { FaCommentDots } from 'react-icons/fa';

function SupportButton() {
  const [showChatbox, setShowChatbox] = useState(false);

  const handleClick = () => {
    setShowChatbox(!showChatbox);
  };

  const handleClose = () => {
    setShowChatbox(false);
  };

  return (
    <div className=" fixed-bottom">
      <Button onClick={handleClick} className='m-3 rounded-circle p-2' variant="primary" >
        <FaCommentDots size={36}/>
      </Button>
      <Chatbox show={showChatbox} handleClose={handleClose} />
    </div>
  );
}

export default SupportButton;
