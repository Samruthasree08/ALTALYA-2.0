"use client";

import { useAuth } from "@/components/auth/AuthProvider";

export default function InternshipApplyButton() {

  const {
    isLoggedIn,
    setOpenAuth,
  } = useAuth();

  const handleApply = () => {

    if (!isLoggedIn) {
      setOpenAuth(true);
      return;
    }

    window.open(
      "https://docs.google.com/forms/d/e/1FAIpQLSdnZu3ZXrgBuPv7m0Y6qqD3v7gi-WJtzMgVpQtiiAb8DJJh-w/viewform?usp=header",
      "_blank"
    );
  };

  return (
    <button
      className="primary-button"
      onClick={handleApply}
    >
      Apply Now
    </button>
  );
}