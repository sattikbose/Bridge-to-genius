import Link from "next/link";

const DashboardFooter = (url) => {
  const currentYear = new Date().getFullYear();
  const launchYear = 2024;
  return (
    <main>
      <Link className="text-center fw-semibold nav-link mt-3 fs-6" href={url}>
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

export default DashboardFooter;
