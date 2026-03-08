"use client";

import { useEffect, useState } from "react";
import { UserSignIn, getAllTeachers } from "@/components/FirebaseFunctions";
import Swal from "sweetalert2";

const TeacherSignInModal = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [teachers, setTeachers] = useState([]);

  const fetchTeachers = async () => {
    const allTeachers = await getAllTeachers();
    if (allTeachers.data) {
      setTeachers(allTeachers?.data);
    } else {
      console.log("Failed To Fetch All Teachers");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSigningIn(true);
    try {
      const teacherExists = teachers.some(
        (teacher) => teacher.Email.toLowerCase() === email.toLowerCase()
      );
      if (!teacherExists) {
        Swal.fire(
          "Teacher Doesn't Exists!",
          "A Teacher With This Email Id Was Not Found. Please Sign Up To Continue...",
          "error"
        );
        setIsSigningIn(false);
        return;
      }
      const response = await UserSignIn(email, password);
      if (response.data) {
        Swal.fire(
          "Signed In Successfully!",
          `Welcome To The Teacher's Portal Of Bridge To Genius!`,
          "success"
        );
        localStorage.setItem("Email", email);
        localStorage.setItem("UserType", "Teacher");
        window.location.replace("/teacher/dashboard/classes");
      } else {
        Swal.fire(
          "We Were Unable To Sign You In!",
          `${response.error}. Please Try Again...`,
          "error"
        );
      }
    } catch (err) {
      console.log(err);
    } finally {
      setIsSigningIn(false);
      setEmail("");
      setPassword("");
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="Email" className="form-label">
          Email Id
        </label>
        <input
          type="email"
          className="form-control"
          placeholder="vinay123@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="Password" className="form-label">
          Password
        </label>
        <input
          type="password"
          className="form-control"
          placeholder="rohit@2024"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn btn-success" disabled={isSigningIn}>
        {isSigningIn ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
};

export default TeacherSignInModal;
