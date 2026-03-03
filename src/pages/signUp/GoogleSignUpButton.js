// GoogleSignupButton.js
import React, { useEffect } from 'react';
import { GoogleLogin } from 'react-google-login';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const GoogleSignupButton = () => {
  const navigate = useNavigate();

  const handleGoogleLogin = async (response) => {
    console.log({'userGoogle responseobj':'response.profileObj'});
    if (response.profileObj) {
      const { googleId,familyName,givenName, name, email, imageUrl } = response.profileObj;

    }
  };


  return (
    <GoogleLogin
      clientId={process.env.REACT_APP_CLIENT_ID}
      buttonText="Sign Up with Google"
      onSuccess={handleGoogleLogin}
      onFailure={(error) => console.error('Google login failed:', error)}
      cookiePolicy="single_host_origin"
      isSignedIn={false}
    />
  );
};

export default GoogleSignupButton;
