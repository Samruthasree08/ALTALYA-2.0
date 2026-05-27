"use client";

import Link from "next/link";
import "@/components/home/home.css";
import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer-section">

      <div className="container-width">

        <div className="footer-wrapper">

          {/* LEFT */}

          <div className="footer-brand">

            <span className="footer-tag">
              ALTALYA SOLUTIONS
            </span>

            <h2 className="footer-heading">
              Building careers
              <br />
              through real learning.
            </h2>

            <p className="footer-text">
              Live mentorship. Industry-focused training.
              Real projects. Real placements.
            </p>

          </div>

          {/* CENTER */}

          <div className="footer-links-wrapper">

            <div className="footer-links-column">

              <h3 className="footer-column-title">
                Navigation
              </h3>

              <Link
                href="/#why-altalya"
                className="footer-link"
              >
                Why Altalya ?
              </Link>

              <Link
                href="/courses"
                className="footer-link"
              >
                Courses
              </Link>

              <Link
                href="/contact"
                className="footer-link"
              >
                Contact
              </Link>

            </div>

            <div className="footer-links-column">

              <h3 className="footer-column-title">
                Legal
              </h3>

              <div className="footer-legal-links">

                <Link
                    href="/privacy-policy"
                    className="footer-link"
                >
                    Privacy Policy
                </Link>
                
                <Link
                    href="/terms-of-service"
                    className="footer-link"
                >
                    Terms of Service
                </Link>

                </div>
            </div>
          </div>

          {/* RIGHT */}

          <div className="footer-contact">

            <h3 className="footer-column-title">
              Contact
            </h3>

            <a
              href="tel:+917560056003"
              className="footer-link"
            >
              +91 75600 56003
            </a>

            <a
              href="mailto:systems@altalya.com"
              className="footer-link"
            >
              systems@altalya.com
            </a>

            <p className="footer-address">
              1/1135-H2, Dharapuram Main Rd,
              opp. to Meenakshi Hospital,
              Tiruppur, Tamil Nadu 641608
            </p>

            {/* SOCIALS */}

            <div className="footer-socials">

              <a
                href="https://www.instagram.com/altalya.solutions"
                target="_blank"
                className="footer-social"
              >
                 <FaInstagram />
                <span>Instagram</span>
              </a>

              <a
                href="https://www.linkedin.com/company/altalya-solutions"
               target="_blank"
               className="footer-social"
              >
                 <FaLinkedinIn />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://www.facebook.com/altalya.solutions"
                target="_blank"
                className="footer-social"
              >
                 <FaFacebookF />
                <span>Facebook</span>
              </a>

            </div>

          </div>

        </div>

        {/* BOTTOM */}

        <div className="footer-bottom">

          <p>
            © 2026 Altalya Solutions Pvt Ltd.
            All rights reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}