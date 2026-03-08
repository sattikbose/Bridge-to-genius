"use client";

import StudentSidebar from "@/components/dashboard/StudentSidebar";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import GoToTop from "@/components/GoToTop";
import { useEffect, useState } from "react";
import Image from "next/image";
import classImg from "@/img/course.webp";
import { getClassById, joinClass } from "@/components/FirebaseFunctions";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
const JoinClass = () => {
  const router = useRouter();
  const [user, setUser] = useState("");
  const [joining, setIsJoining] = useState(false);

  // Heading
  useEffect(() => {
    document.title = "Student's Dashboard | Bridge To Genius";
    document.description = "Student's Dashboard Of Bridge To Genius.";
    setUser(localStorage.getItem("Email"));
  }, [user]);

  const [classCode, setClassCode] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsJoining(true);
    try {
      const classData = await getClassById(classCode);
      if (classData.data) {
        const classD = classData.data;
        console.log(classData.data);
        const response = await joinClass(classD.ClassName,classD.CreatedBy,classD.Room,classD.Section,classD.Subject,user, classCode);
        if (response.data) {
          Swal.fire(
            `Joined Class Successfully!`,
            `Taking You To Your Classes...`,
            "success"
          );
          router.push("/student/dashboard/classes");
        } else {
          Swal.fire(
            "We Were Unable To Join You In This Class!",
            `${response.error}. Please Try Again...`,
            "error"
          );
        }
      } else {
        Swal.fire(
          "Unable To Join This Class!",
          "Please Try Again With Correct Class Code...",
          "error"
        );
      }
    } catch (err) {
      console.log(err);
    } finally {
      setIsJoining(false);
      setClassCode("");
    }
  };

  return (
    <div>
      <StudentSidebar />
      <div className="addminheight">
        <div className="row">
          <div className="col-sm">
            <div className="outer">
              <div className="middle">
                <div className="inner">
                  <h1 className="fw-semibold">Join A Class</h1>
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label htmlFor="Class Code" className="form-label">
                        Class Code
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        aria-describedby="class code"
                        placeholder="8vxh1cVKGpuBReFNSJH8"
                        value={classCode}
                        onChange={(e) => setClassCode(e.target.value)}
                        required
                      />
                    </div>
                    <button
                      className="btn btn-success"
                      type="submit"
                      disabled={joining}
                    >
                      {joining ? "Joining" : "Join Class"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
          <div className="col-sm">
            <div className="outer">
              <div className="middle">
                <div className="inner">
                  <Image src={classImg} alt="class" id="animateimg" placeholder="blur"/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <GoToTop goto="/student/dashboard/classes" />
      <DashboardFooter url="/student/dashboard" />
    </div>
  );
};

export default JoinClass;
