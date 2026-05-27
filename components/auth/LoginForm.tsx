"use client";

import { useAuth } from "./AuthProvider";

export default function LoginForm() {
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
        <label>Email</label>

        <input
          type="email"
          placeholder="Enter your email"
          required
        />
      </div>

      <div className="auth-field">
        <label>Password</label>

        <input
          type="password"
          placeholder="Enter password"
          required
        />
      </div>

      <button
        type="submit"
        className="auth-submit"
      >
        Login
      </button>
    </form>
  );
}