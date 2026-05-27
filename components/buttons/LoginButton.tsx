"use client";

import { useAuth }
from "@/components/auth/AuthProvider";

export default function LoginButton() {
  const {
    isLoggedIn,
    setOpenAuth,
    user,
    logout,
  } = useAuth();

  if (isLoggedIn) {
    return (
      <button onClick={logout}>
        {user?.displayName || "Logout"}
      </button>
    );
  }

  return (
    <button
      onClick={() =>
        setOpenAuth(true)
      }
    >
      Login
    </button>
  );
}