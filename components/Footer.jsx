"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import AllBlockedLinks from "@/components/AllBlockedLinks";

const Footer = () => {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();
  const launchYear = 2024;
  return (
    <main
      className={`text-center mt-3 ${
        AllBlockedLinks.some((item) => pathname.includes(item.link))
          ? "d-none"
          : ""
      }`}
    >
      <Link className="text-center fw-semibold nav-link mt-3 fs-6" href="/">
        <p>
          &copy;&nbsp;
          {launchYear === currentYear
            ? currentYear
            : `${launchYear} - ${currentYear}`}
          &nbsp;Bridge To Genius. All Rights Reserved.
        </p>
      </Link>
    </main>
  );
};

export default Footer;
