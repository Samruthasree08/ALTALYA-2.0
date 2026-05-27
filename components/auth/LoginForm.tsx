"use client";

import { useState } from "react";

import {
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

import {
  auth,
  googleProvider,
} from "@/lib/firebase";

import { useAuth } from "./AuthProvider";

export default function LoginForm() {
  const { setOpenAuth } = useAuth();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      console.log(
        "Login success:",
        userCredential.user
      );

      alert("Login successful");

      setOpenAuth(false);

    } catch (error: any) {

      console.log(
        "Firebase Login Error:",
        error
      );

      console.log(
        "Error Code:",
        error.code
      );

      console.log(
        "Error Message:",
        error.message
      );

      // Better error messages
      switch (error.code) {

        case "auth/user-not-found":
          alert("No account found");
          break;

        case "auth/wrong-password":
          alert("Wrong password");
          break;

        case "auth/invalid-email":
          alert("Invalid email");
          break;

        case "auth/invalid-credential":
          alert(
            "Invalid email or password"
          );
          break;

        case "auth/too-many-requests":
          alert(
            "Too many attempts. Try later."
          );
          break;

        default:
          alert(error.message);
      }

    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin =
    async () => {
      try {

        const result =
          await signInWithPopup(
            auth,
            googleProvider
          );

        console.log(
          "Google login success:",
          result.user
        );

        alert(
          "Google login successful"
        );

        setOpenAuth(false);

      } catch (error: any) {

        console.log(
          "Google Login Error:",
          error
        );

        alert(error.message);
      }
    };

  return (
    <div className="auth-form-container">

      <form
        className="auth-form"
        onSubmit={handleLogin}
      >

        <div className="auth-field">
          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />
        </div>

        <div className="auth-field">
          <label>Password</label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            required
          />
        </div>

        <button
          type="submit"
          className="auth-submit"
          disabled={loading}
        >
          {loading
            ? "Logging in..."
            : "Login"}
        </button>

      </form>

      <button
        className="google-btn"
        onClick={handleGoogleLogin}
      >
        Continue with Google
      </button>

    </div>
  );
}