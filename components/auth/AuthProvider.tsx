"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";

const AuthContext = createContext<any>(null);

export function AuthProvider({
  children,
}: any) {
  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  const [openAuth, setOpenAuth] =
    useState(false);

  const login = () => {
    setIsLoggedIn(true);

    setOpenAuth(false);
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        openAuth,
        setOpenAuth,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () =>
  useContext(AuthContext);