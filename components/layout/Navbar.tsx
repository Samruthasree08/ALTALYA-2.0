"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import LoginButton from "@/components/buttons/LoginButton";

const links = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/courses" },
  { name: "Interns", href: "/interns" },
  { name: "Community", href: "/community" },
  { name: "Reviews", href: "/reviews" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [showNavbar, setShowNavbar] = useState(true);

  useEffect(() => {
    let lastScroll = 0;

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScroll) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* TOP LEFT LOGO */}
      <div className="navbar-logo-wrapper">
        <Image
          src="/logo.png"
          alt="Altalya"
          width={220}
          height={60}
          className="navbar-main-logo"
          priority
        />
      </div>

      {/* CENTER FLOATING NAVBAR */}
      <header
        className={`navbar-wrapper ${
          showNavbar
            ? "navbar-visible"
            : "navbar-hidden"
        }`}
      >
        <nav className="navbar">
          <div className="navbar-links">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="navbar-link"
              >
                {link.name}
              </Link>
            ))}
            <LoginButton />
          </div>
        </nav>
      </header>
    </>
  );
}

