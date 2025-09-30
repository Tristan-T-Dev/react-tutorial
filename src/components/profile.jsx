import React from 'react'

function Profile() {
    const name = 'Katherine Johnson';
  return (
    <div>    
        <img
        src="https://i.imgur.com/MK3eW3Am.jpg"
        alt="Katherine Johnson"
        />
        <h1>Hello, {name}!</h1>
    </div>
  );
}

export default Profile
