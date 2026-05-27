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
      "https://forms.gle/sRn94RziFLK9fGqP9",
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