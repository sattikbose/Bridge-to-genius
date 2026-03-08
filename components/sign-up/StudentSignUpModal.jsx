"use client";

import { useEffect, useState } from "react";
import { SignUpStudent, getAllStudents } from "@/components/FirebaseFunctions";
import Swal from "sweetalert2";

const StudentSignUpModal = () => {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [degree, setDegree] = useState("");
  const [stream, setStream] = useState("");
  const [institute, setInstitute] = useState("");
  const [studentId, setStudentId] = useState("");
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const allStudents = await getAllStudents();
    if (allStudents.data) {
      setStudents(allStudents?.data);
    } else {
      console.log("Failed To Fetch All Students");
    }
  };
  // console.log("Student", students);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSigningUp(true);
    try {
      const studentExists = students.some(
        (student) => student.Email.toLowerCase() === email.toLowerCase()
      );
      if (studentExists) {
        Swal.fire(
          "Student Exists!",
          "A Student With This Email Id Already Exists. Please Login To Continue...",
          "error"
        );
        setIsSigningUp(false);
        return;
      }
      const response = await SignUpStudent(
        name,
        dob,
        mobileNo,
        email,
        password,
        address,
        degree,
        stream,
        institute,
        studentId
      );
      if (response.data) {
        Swal.fire(
          "Signed Up Successfully!",
          `Welcome To Bridge To Genius ${name} !`,
          "success"
        );
        localStorage.setItem("Email", email);
        localStorage.setItem("UserType", "Student");
        window.location.replace("/student/dashboard");
      } else {
        Swal.fire(
          "We Were Unable To Sign You Up!",
          `${response.error}. Please Try Again...`,
          "error"
        );
      }
    } catch (err) {
      console.log(err);
    } finally {
      setIsSigningUp(false);
      setName("");
      setMobileNo("");
      setAddress("");
      setDob("");
      setEmail("");
      setPassword("");
      setDegree("");
      setStream("");
      setInstitute("");
      setStudentId("");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="Name" className="form-label">
          Name
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="Rohit Sharma"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="Dob" className="form-label">
          Date Of Birth
        </label>
        <input
          type="date"
          className="form-control"
          placeholder="19/12/2001"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="Mobile No" className="form-label">
          Mobile No
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="+91 9876543210"
          value={mobileNo}
          onChange={(e) => setMobileNo(e.target.value)}
          required
        />
      </div>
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
      <div className="mb-3">
        <label htmlFor="Address" className="form-label">
          Address
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="Abc Road,Sector-2,Delhi-01,India"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="Degree" className="form-label">
          Degree Name
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="Bachelor Of Technology"
          value={degree}
          onChange={(e) => setDegree(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="Stream" className="form-label">
          Stream Name
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="Computer Science And Engineering"
          value={stream}
          onChange={(e) => setStream(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="Institute" className="form-label">
          Institute Name
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="Indian Institute Of Technology"
          value={institute}
          onChange={(e) => setInstitute(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="Student Id" className="form-label">
          Student ID
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="IIT-KGP-00201"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn btn-success" disabled={isSigningUp}>
        {isSigningUp ? "Signing Up..." : "Sign Up"}
      </button>
    </form>
  );
};

export default StudentSignUpModal;
