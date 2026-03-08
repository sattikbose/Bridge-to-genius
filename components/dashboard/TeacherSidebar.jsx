"use client";

import TeacherDashboardItems from "./TeacherDashboardItems";
import Image from "next/image";
import logo from "@/img/logo.webp";
import { logOutUser } from "../FirebaseFunctions";
import Swal from "sweetalert2";
import { usePathname } from "next/navigation";
import GoBackButton from "../GoBackButton";

const TeacherSidebar = () => {
  const pathname = usePathname();
  const handleSignOut = async () => {
    const result = await Swal.fire({
      title: "Sign Out?",
      text: "Are You Sure,You Want To Sign Out?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes,Sign Me Out!",
    });
    if (result.isConfirmed) {
      const status = await logOutUser();
      if (status.error) {
        Swal.fire("Failed To Sign Out!", "Please Try Again...", "error");
      } else {
        Swal.fire(
          "Signed Out Successfully!",
          "Taking You Back To Home.",
          "success"
        );
        window.location.replace("/");
      }
    }
  };

  return (
    <div>
      <button
        className="btn btn-info btn-lg fw-bold fixed-top dbtn"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#offcanvasWithBothOptions"
        aria-controls="offcanvasWithBothOptions"
      >
        Menu
      </button>
      <GoBackButton />

      <div
        className="offcanvas offcanvas-start text-center"
        data-bs-scroll="true"
        tabIndex="-1"
        id="offcanvasWithBothOptions"
        aria-labelledby="offcanvasWithBothOptionsLabel"
      >
        <div className="offcanvas-header">
          <h4 className="offcanvas-title fw-bold" id="staticBackdropLabel">
            <a href="/teacher/dashboard/classes" className="nav-link">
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
            {/* <a
              className={`nav-link ${
                pathname === "/teacher/dashboard"
                  ? "active p-2 fs-5"
                  : " p-2 fs-5"
              }`}
              href={"/teacher/dashboard/classes"}
            >
              Home
            </a> */}
            {TeacherDashboardItems.map(({ id, title, gotoLink }) => (
              <a
                key={id}
                className={`nav-link ${
                  pathname === gotoLink ? "active p-2 fs-5" : "p-2 m-2 fs-5"
                }`}
                href={gotoLink}
              >
                {title}
              </a>
            ))}
            <button
              className="btn btn-danger mt-2 btn-lg"
              onClick={handleSignOut}
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherSidebar;
