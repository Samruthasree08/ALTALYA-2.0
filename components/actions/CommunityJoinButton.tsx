"use client";

export default function CommunityJoinButton() {
  const handleJoin = () => {
    window.open(
      "https://discord.com",
      "_blank"
    );
  };

  return (
    <button
      className="primary-button"
      onClick={handleJoin}
    >
      Join Community
    </button>
  );
}