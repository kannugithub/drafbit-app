// GoogleLoginButton.js

import React, { useEffect } from 'react';

const GoogleLoginButton = ({ onSuccess, onFailure }) => {
  useEffect(() => {

  
    const script = document.createElement('script');
    script.src = 'https://apis.google.com/js/platform.js';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  
    script.onload = () => {

  
      // Initialize the Google API
      window.gapi.load('auth2', () => {
 
  
        window.gapi.auth2.init({
          client_id:'clientId',
        });
      });
    };
  
    script.onerror = (error) => {
      console.error('Script error:', error);
    };
  
    return () => {
    
      // Cleanup: remove the script when the component is unmounted
      document.head.removeChild(script);
    };
  }, []);
  
  

  const handleGoogleLogin = () => {
    const auth2 = window.gapi.auth2.getAuthInstance();

    auth2.signIn()
      .then((googleUser) => {
        const profile = googleUser.getBasicProfile();
        onSuccess({
          id: profile.getId(),
          name: profile.getName(),
          email: profile.getEmail(),
          imageUrl: profile.getImageUrl(),
        });
      })
      .catch((error) => {
        console.log('Google login error:', error);
        onFailure();
      });
  };

  return (
    <button onClick={handleGoogleLogin}>
      Login with Google
    </button>
  );
};

export default GoogleLoginButton;
