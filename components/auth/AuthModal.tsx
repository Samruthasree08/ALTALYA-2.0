"use client";

import { useState } from "react";

import { X } from "lucide-react";

import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

import "./auth.css";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({
  isOpen,
  onClose,
}: AuthModalProps) {
  const [mode, setMode] = useState<
    "login" | "register"
  >("login");

  if (!isOpen) return null;

  return (
    <div
      className="auth-overlay"
      onClick={onClose}
    >
      <div
        className="auth-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="auth-close"
          onClick={onClose}
        >
          <X size={22} />
        </button>

        <div className="auth-header">
          <h2>
            {mode === "login"
              ? "Welcome Back"
              : "Create Account"}
          </h2>

          <p>
            {mode === "login"
              ? "Login to continue"
              : "Create your Altalya account"}
          </p>
        </div>

        {mode === "login" ? (
          <LoginForm />
        ) : (
          <RegisterForm />
        )}

        <div className="auth-switch">
          {mode === "login" ? (
            <>
              <span>
                Don’t have an account?
              </span>

              <button
                onClick={() =>
                  setMode("register")
                }
              >
                Register
              </button>
            </>
          ) : (
            <>
              <span>
                Already have an account?
              </span>

              <button
                onClick={() =>
                  setMode("login")
                }
              >
                Login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}