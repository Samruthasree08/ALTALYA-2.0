"use client";

import AuthModal from "@/components/auth/AuthModal";
import { useAuth } from "@/components/auth/AuthProvider";

export default function LoginButton() {
  const {
    openAuth,
    setOpenAuth,
    isLoggedIn,
    logout,
  } = useAuth();

  return (
    <>
      {isLoggedIn ? (
        <button
          className="primary-button"
          onClick={logout}
        >
          Logout
        </button>
      ) : (
        <button
          className="primary-button"
          onClick={() => setOpenAuth(true)}
        >
          Login
        </button>
      )}

      <AuthModal
        isOpen={openAuth}
        onClose={() => setOpenAuth(false)}
      />
    </>
  );
}