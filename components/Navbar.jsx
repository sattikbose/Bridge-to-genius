"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import logo from "@/img/logo.webp";
import NavLinks from "./NavLinks";
import AllBlockedLinks from "./AllBlockedLinks";
import { useEffect, useState } from "react";

const Navbar = () => {
  const pathname = usePathname();

  const [userEmail, setUserEmail] = useState("");
  const [userType, setUserType] = useState("");

  useEffect(() => {
    setUserEmail(localStorage.getItem("Email"));
    setUserType(localStorage?.getItem("UserType"));
  }, [userEmail, userType]);

  return (
    <main>
      <nav
        className={`navbar navbar-expand-lg fixed-top text-center pcnav ${
          AllBlockedLinks.some((item) => pathname.includes(item.link))
            ? "d-none"
            : ""
        }`}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-uppercase fw-bolder" href="/">
            <Image
              src={logo}
              alt="logo"
              className="logo"
              placeholder="blur"
              priority
            />
            &nbsp; Bridge To Genius
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav" id="mainnav">
              {NavLinks.map(({ id, title, link }) => (
                <Link
                  key={id}
                  className={`nav-link ${pathname === link ? "active" : ""}`}
                  href={link}
                >
                  {title}
                </Link>
              ))}
              {userEmail && (
                <Link
                  className="btn btn-success ms-2"
                  href={
                    userType === "Teacher"
                      ? "/teacher/dashboard"
                      : "/student/dashboard"
                  }
                >
                  Dashboard
                </Link>
              )}
              {/* Conditional rendering of Sign In and Sign Up buttons */}
              {!userEmail && (
                <>
                  <Link
                    className={`nav-link ${
                      pathname === "/sign-up" ? "active" : ""
                    }`}
                    href="/sign-up"
                  >
                    Sign Up
                  </Link>
                  <Link
                    className={`nav-link ${
                      pathname === "/sign-in" ? "active" : ""
                    }`}
                    href="/sign-in"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
      {/* Mob Nav */}
      <nav
        className={`mobnav fixed-top ${
          AllBlockedLinks.some((item) => pathname.includes(item.link))
            ? "d-none"
            : ""
        }`}
      >
        <button
          className="menubtn rounded shadow-lg"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#staticBackdrop"
          aria-controls="staticBackdrop"
        >
          <i className="bi bi-menu-button-wide-fill fs-3"></i>
        </button>
        <div
          className="offcanvas offcanvas-start text-center"
          data-bs-backdrop="static"
          tabIndex="-1"
          id="staticBackdrop"
          aria-labelledby="staticBackdropLabel"
        >
          <div className="offcanvas-header">
            <h4 className="offcanvas-title fw-bold" id="staticBackdropLabel">
              <a href="/" className="nav-link">
                <Image
                  src={logo}
                  className="logo"
                  alt="logo"
                  placeholder="blur"
                />{" "}
                Bridge To Genius
              </a>
            </h4>
            <button
              type="button"
              className="btn-close rounded shadow-lg"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>
          <div className="offcanvas-body">
            <div id="mainnav">
              {NavLinks.map(({ id, title, link }) => (
                <a
                  key={id}
                  className={`nav-link m-2 ${
                    pathname === link ? "active p-2 fs-5" : " p-2 fs-5"
                  }`}
                  href={link}
                >
                  {title}
                </a>
              ))}
              {userEmail && (
                <a
                  className="btn btn-success mt-2"
                  href={
                    userType === "Teacher"
                      ? "/teacher/dashboard"
                      : "/student/dashboard"
                  }
                >
                  Dashboard
                </a>
              )}
              {/* Conditional rendering of Sign In and Sign Up buttons */}
              {!userEmail && (
                <>
                  <a
                    className={`nav-link m-2 ${
                      pathname === "/sign-up" ? "active p-2 fs-5" : " p-2 fs-5"
                    }`}
                    href="/sign-up"
                  >
                    Sign Up
                  </a>
                  <a
                    className={`nav-link m-2 ${
                      pathname === "/sign-in" ? "active p-2 fs-5" : " p-2 fs-5"
                    }`}
                    href="/sign-in"
                  >
                    Sign In
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </main>
  );
};

export default Navbar;
