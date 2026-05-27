"use client";

import { useAuth } from "@/components/auth/AuthProvider";

export default function CourseRegisterButton() {
  const {
    isLoggedIn,
    setOpenAuth,
  } = useAuth();

  const handleRegister = () => {
    if (!isLoggedIn) {
      setOpenAuth(true);

      return;
    }

    window.open(
      "https://forms.gle/VHAnN6FX7kywmNyd7",
      "_blank"
    );
  };

  return (
    <button
      className="primary-button"
      onClick={handleRegister}
    >
      Register Now
    </button>
  );
}