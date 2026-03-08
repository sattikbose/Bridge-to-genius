"use client";

import StudentDashboardItems from "@/components/dashboard/StudentDashboardItems";
import StudentSidebar from "@/components/dashboard/StudentSidebar";
import DashboardItemCards from "@/components/dashboard/DashboardItemCards";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import GoToTop from "@/components/GoToTop";
import { useEffect, useState } from "react";

const StudentDashboard = () => {
  const [user, setUser] = useState("");
  // Heading
  useEffect(() => {
    document.title = "Student's Dashboard | Bridge To Genius";
    document.description = "Student's Dashboard Of Bridge To Genius.";
    const userEmail = localStorage.getItem("Email");
    // Split the email address and extract the part before '@'
    const username = userEmail.split("@")[0];
    setUser(username);
  }, []);
  return (
    <div>
      <StudentSidebar />
      <div className="addminheight">
        <h1 className="text-center fw-semibold text-capitalize">
          Welcome {user}!
        </h1>
        <div className="row">
          {StudentDashboardItems.map((item, index) => (
            <DashboardItemCards key={index} data={item} />
          ))}
        </div>
      </div>
      <GoToTop goto="/teacher/dashboard" />
      <DashboardFooter url="/teacher/dashboard" />
    </div>
  );
};

export default StudentDashboard;
