"use client";

import { useEffect, useState } from "react";
import { UserSignIn, getAllStudents } from "@/components/FirebaseFunctions";
import Swal from "sweetalert2";

const StudentSignInModal = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const allStudents = await getAllStudents();
    if (allStudents.data) {
      setStudents(allStudents?.data);
    } else {
      console.log("Failed To Fetch All Students");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSigningIn(true);
    try {
      const studentExists = students.some(
        (student) => student.Email.toLowerCase() === email.toLowerCase()
      );
      if (!studentExists) {
        Swal.fire(
          "Student Doesn't Exists!",
          "A Student With This Email Id Was Not Found. Please Sign Up To Continue...",
          "error"
        );
        setIsSigningIn(false);
        return;
      }
      const response = await UserSignIn(email, password);
      if (response.data) {
        Swal.fire(
          "Signed In Successfully!",
          `Welcome To The Student's Portal Of Bridge To Genius Portal!`,
          "success"
        );
        localStorage.setItem("Email", email);
        localStorage.setItem("UserType", "Student");
        window.location.replace("/student/dashboard");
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
    fetchStudents();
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
          placeholder="rohit123@gmail.com"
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

export default StudentSignInModal;
