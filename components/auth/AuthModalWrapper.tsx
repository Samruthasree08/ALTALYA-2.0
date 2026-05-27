"use client";

import AuthModal from "./AuthModal";

import { useAuth }
from "./AuthProvider";

export default function AuthModalWrapper() {
  const {
    openAuth,
    setOpenAuth,
  } = useAuth();

  return (
    <AuthModal
      isOpen={openAuth}
      onClose={() =>
        setOpenAuth(false)
      }
    />
  );
}