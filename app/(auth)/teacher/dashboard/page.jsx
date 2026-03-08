"use client";

import TeacherDashboardItems from "@/components/dashboard/TeacherDashboardItems";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";
import DashboardItemCards from "@/components/dashboard/DashboardItemCards";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import GoToTop from "@/components/GoToTop";
import { useEffect, useState } from "react";

const TeacherDashboard = () => {
  const [user, setUser] = useState("");
  // Heading
  useEffect(() => {
    document.title = "Teacher's Dashboard | Bridge To Genius";
    document.description = "Teacher's Dashboard Of Bridge To Genius.";
    const userEmail = localStorage.getItem("Email");
    // Split the email address and extract the part before '@'
    const username = userEmail.split("@")[0];
    setUser(username);
  }, []);
  return (
    <div>
      <TeacherSidebar />
      <div className="addminheight">
        <h1 className="text-center fw-semibold text-capitalize">
          Welcome {user}!
        </h1>
        <div className="row">
          {TeacherDashboardItems.map((item, index) => (
            <DashboardItemCards key={index} data={item} />
          ))}
        </div>
      </div>
      <GoToTop goto="/teacher/dashboard" />
      <DashboardFooter url="/teacher/dashboard" />
    </div>
  );
};

export default TeacherDashboard;
