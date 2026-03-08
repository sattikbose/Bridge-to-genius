"use client";

import { useState, useEffect } from "react";
import GoToTop from "@/components/GoToTop";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";
import {
  getAllClasses,
  getAllJoinedClasses,
} from "@/components/FirebaseFunctions";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import DashboardItemCards from "@/components/dashboard/DashboardItemCards";
import GlobalNoItemFound from "@/components/GlobalNoItemFound";
import JoinedClassesCard from "@/components/dashboard/JoinedClassesCard";
import StudentSidebar from "@/components/dashboard/StudentSidebar";

const StudentClasses = () => {
  const [userEmail, setUserEmail] = useState("");
  const [name, setName] = useState("");
  const [section, setSection] = useState("");
  const [subject, setSubject] = useState("");
  const [room, setRoom] = useState("");
  const [classes, setClasses] = useState([]);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Classes | Bridge To Genius";
    document.description = "Classes Section Of Bridge To Genius.";
    const user = localStorage.getItem("Email");
    setUserEmail(user);
  }, []);

  const fetchClasses = async () => {
    setLoading(true);
    try {
      const allClasses = await getAllJoinedClasses();
      if (allClasses.data) {
        const userClasses = allClasses.data
          .filter((classItem) => classItem.StudentEmail === userEmail)
          .sort((a, b) => b.JoinedAt.seconds - a.JoinedAt.seconds);
        setClasses(userClasses);
      } else {
        console.log("Failed To Fetch All Classes");
      }
    } catch (err) {
      console.error("Error fetching classes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userEmail) {
      fetchClasses();
    }
  }, [userEmail]);

  return (
    <div className="addminheight">
      <StudentSidebar />
      <h1 className="fw-semibold text-center">Your Classes</h1>
      <div>
        {loading ? (
          <LoadingSkeleton />
        ) : classes.length > 0 ? (
          <div className="row">
            {classes.map((avClasses, index) => (
              <div className="col-sm-4" key={avClasses.id}>
                <p className="fw-semibold">Class-{classes.length - index}</p>
                <JoinedClassesCard data={avClasses} />
              </div>
            ))}
          </div>
        ) : (
          <GlobalNoItemFound missingItem="Class" />
        )}
      </div>
      <GoToTop goto="/student/dashboard/classes" />
      <DashboardFooter url="/student/dashboard/classes" />
    </div>
  );
};

export default StudentClasses;
