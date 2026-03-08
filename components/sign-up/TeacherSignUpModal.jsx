"use client";

import { useEffect, useState } from "react";
import { SignUpTeacher, getAllTeachers } from "@/components/FirebaseFunctions";
import Swal from "sweetalert2";

const TeacherSignUpModal = () => {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [qualifications, setQualifications] = useState("");
  const [experiences, setExperiences] = useState("");
  const [achievements, setAchievements] = useState("");
  const [isSigningUp, setIsSigningUp] = useState(false);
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
    setIsSigningUp(true);
    try {
      const teacherExists = teachers.some(
        (teacher) => teacher.Email.toLowerCase() === email.toLowerCase()
      );
      if (teacherExists) {
        Swal.fire(
          "Teacher Exists!",
          "A Teacher With This Email Id Already Exists. Please Login To Continue...",
          "error"
        );
        setIsSigningUp(false);
        return;
      }
      const response = await SignUpTeacher(
        name,
        dob,
        mobileNo,
        email,
        password,
        address,
        qualifications,
        experiences,
        achievements
      );
      if (response.data) {
        Swal.fire(
          "Signed Up Successfully!",
          `Welcome To Bridge To Genius ${name} !`,
          "success"
        );
        localStorage.setItem("Email", email);
        localStorage.setItem("UserType", "Teacher");
        window.location.replace("/teacher/dashboard");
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
      setQualifications("");
      setExperiences("");
      setAchievements("");
    }
  };

  useEffect(() => {
    fetchTeachers();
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
          placeholder="Mr. Vinay Kumar"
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
        <label htmlFor="Qualifications" className="form-label">
          Qualifications
        </label>
        <textarea
          type="text"
          className="form-control"
          placeholder="Btech(CSE),MTech(Cse)"
          value={qualifications}
          onChange={(e) => setQualifications(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="Experiences" className="form-label">
          Experiences
        </label>
        <textarea
          type="text"
          className="form-control"
          placeholder="SDE At Apple(2 Years),Senior Professor(IIT Kharagpur-3 Years)"
          value={experiences}
          onChange={(e) => setExperiences(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="Achievements" className="form-label">
          Achievements
        </label>
        <textarea
          type="text"
          className="form-control"
          placeholder="Won Best Teacher Award At ABC College"
          value={achievements}
          onChange={(e) => setAchievements(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn btn-success" disabled={isSigningUp}>
        {isSigningUp ? "Signing Up..." : "Sign Up"}
      </button>
    </form>
  );
};

export default TeacherSignUpModal;
