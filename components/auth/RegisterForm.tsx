"use client";

import { useAuth } from "./AuthProvider";

export default function RegisterForm() {
  const { login } = useAuth();

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    login();
  };

  return (
    <form
      className="auth-form"
      onSubmit={handleSubmit}
    >
      <div className="auth-field">
        <label>Full Name</label>

        <input
          type="text"
          placeholder="Enter your name"
          required
        />
      </div>

      <div className="auth-field">
        <label>Email</label>

        <input
          type="email"
          placeholder="Enter email"
          required
        />
      </div>

      <div className="auth-field">
        <label>Password</label>

        <input
          type="password"
          placeholder="Create password"
          required
        />
      </div>

      <button
        type="submit"
        className="auth-submit"
      >
        Create Account
      </button>
    </form>
  );
}