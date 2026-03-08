"use client";

import { useState, useEffect } from "react";
import GoToTop from "@/components/GoToTop";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";
import { getAllClasses, createClass } from "@/components/FirebaseFunctions";
import Swal from "sweetalert2";
import GlobalNoDataFound from "@/components/GlobalNoDataFound";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import ClassesCard from "@/components/dashboard/ClassesCard";

const Classes = () => {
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
      const allClasses = await getAllClasses();
      if (allClasses.data) {
        const userClasses = allClasses.data
          .filter((classItem) => classItem.CreatedBy === userEmail)
          .sort((a, b) => b.CreatedAt.seconds - a.CreatedAt.seconds);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsCreating(true);
    try {
      const classExists = classes.some(
        (avClasses) =>
          avClasses.ClassName.trim().toLowerCase() ===
            name.trim().toLowerCase() &&
          avClasses.Section.trim().toLowerCase() ===
            section.trim().toLowerCase() &&
          avClasses.Subject.trim().toLowerCase() ===
            subject.trim().toLowerCase() &&
          avClasses.Room.trim().toLowerCase() === room.trim().toLowerCase()
      );
      if (classExists) {
        Swal.fire(
          "Class Exists!",
          "A Class With The Same Data Already Exists. Please Check Your Created Classes...",
          "error"
        );
        setIsCreating(false);
        return;
      }
      const response = await createClass(
        name,
        section,
        subject,
        room,
        userEmail
      );
      if (response.data) {
        Swal.fire(
          `Created ${name} Class Successfully!`,
          `Taking You Back...`,
          "success"
        );
        fetchClasses();
      } else {
        Swal.fire(
          "We Were Unable To Create This Class!",
          `${response.error}. Please Try Again...`,
          "error"
        );
      }
    } catch (err) {
      console.log(err);
    } finally {
      setIsCreating(false);
      setName("");
      setSection("");
      setSubject("");
      setRoom("");
    }
  };

  useEffect(() => {
    if (userEmail) {
      fetchClasses();
    }
  }, [userEmail]);

  return (
    <div className="addminheight">
      <TeacherSidebar />
      <div className="row minheightdiv">
        <div className="col-sm-5">
          <h1 className="fw-semibold text-center">Your Created Classes</h1>
          <div className="fixheight">
            {loading ? (
              <LoadingSkeleton />
            ) : classes.length > 0 ? (
              <>
                {classes.map((avClasses, index) => (
                  <div key={avClasses.id}>
                    <p className="fw-semibold">
                      Class-{classes.length - index}
                    </p>
                    <ClassesCard data={avClasses} />
                  </div>
                ))}
              </>
            ) : (
              <GlobalNoDataFound missingItem="Class" />
            )}
          </div>
        </div>
        <div className="col-sm">
          <h1 className="fw-semibold text-center">Create A New Class</h1>
          <form className="p-4 shadow-lg rounded" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="Class Name" className="form-label">
                Class Name
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Physics Theory"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="Section" className="form-label">
                Section
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="A"
                required
                value={section}
                onChange={(e) => setSection(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="Subject" className="form-label">
                Subject
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Physics"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="Room" className="form-label">
                Room
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="CS-01"
                required
                value={room}
                onChange={(e) => setRoom(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="btn btn-success"
              disabled={isCreating}
            >
              {isCreating ? "Creating..." : "Create"}
            </button>
          </form>
        </div>
      </div>
      <GoToTop goto="/teacher/dashboard/create/class" />
      <DashboardFooter url="/teacher/dashboard/" />
    </div>
  );
};

export default Classes;
