import React, { createContext, useState } from "react";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import auth from "../firebasse/firebase.config";

export const AuthContext = createContext(null);

const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  console.log(user);

  const googleProvider = new GoogleAuthProvider();

  const handleGoogleProvider = () => {
    return signInWithPopup(auth, googleProvider)
  };

  const authData = {
    user,
    setUser,
    handleGoogleProvider,
  };

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;