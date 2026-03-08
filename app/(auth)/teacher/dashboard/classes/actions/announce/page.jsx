"use client";

import {
  createClassAnnouncements,
  deleteAnnouncement,
  getAllClassAnnouncements,
} from "@/components/FirebaseFunctions";
import GlobalNoDataFound from "@/components/GlobalNoDataFound";
import GoToTop from "@/components/GoToTop";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import AnnouncementsCard from "@/components/dashboard/AnnouncementsCard";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

const Announce = () => {
  const [userEmail, setUserEmail] = useState("");
  // const [userType, setUserType] = useState("");
  const [classAnnouncements, setClassAnnouncements] = useState([]);
  const searchParams = useSearchParams();
  const cId = searchParams.get("cId");
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");
  const [announcing, setAnnouncing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Announce Something | Bridge To Genius";
    document.description =
      "Announce Something From Teacher Dashboard Of Bridge To Genius";
    const userEmail = localStorage.getItem("Email");
    setUserEmail(userEmail);
    // const userT = localStorage.getItem("UserType");
    // setUserType(userT);
  }, []);

  const fetchClassAnnouncements = async () => {
    setLoading(true);
    try {
      const allAnnouncements = await getAllClassAnnouncements();
      if (allAnnouncements.data) {
        const userAnnouncements = allAnnouncements.data
          .filter(
            (announcementItem) =>
              announcementItem.AnnouncedBy === userEmail &&
              announcementItem.AnnouncementForClass === cId
          )
          .sort((a, b) => b.AnnouncedAt.seconds - a.AnnouncedAt.seconds);
        setClassAnnouncements(userAnnouncements);
      } else {
        console.log("Failed To Fetch All Announcements");
      }
    } catch (err) {
      console.error("Error fetching announcements:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAnnouncing(true);
    try {
      const classAnnouncementExists = classAnnouncements.some(
        (avClassAnnouncement) =>
          avClassAnnouncement.Reason.trim().toLowerCase() ===
            reason.trim().toLowerCase() &&
          avClassAnnouncement.Announcement.trim().toLowerCase() ===
            msg.trim().toLowerCase() &&
          avClassAnnouncement.AnnouncementForClass.trim().toLowerCase() ===
            cId.trim().toLowerCase() &&
          avClassAnnouncement.AnnouncedBy.trim().toLowerCase() ===
            userEmail.trim().toLowerCase()
      );
      if (classAnnouncementExists) {
        Swal.fire(
          "Class Announcement Exists!",
          "A Class Announcement With The Same Data Already Exists. Please Check Your Created Class Announcements...",
          "error"
        );
        setAnnouncing(false);
        return;
      }
      const response = await createClassAnnouncements(
        reason,
        msg,
        cId,
        userEmail
      );
      if (response.data) {
        Swal.fire(`Announced Successfully!`, `Taking You Back...`, "success");
        fetchClassAnnouncements();
      } else {
        Swal.fire(
          "We Were Unable To Announce This!",
          `${response.error}. Please Try Again...`,
          "error"
        );
      }
    } catch (err) {
      console.log(err);
    } finally {
      setAnnouncing(false);
      setReason("");
      setMsg("");
    }
  };

  const handleDelete = async (aId) => {
    Swal.fire({
      title: "Are You Sure?",
      text: "You Won't Be Able To Revert This!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Delete It!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteAnnouncementCall(aId);
      }
    });
  };

  const deleteAnnouncementCall = async (id) => {
    const response = await deleteAnnouncement(id);
    if (response.error) {
      Swal.fire(
        "Failed To Delete This Announcement!",
        "Please Try Again.",
        "error"
      );
    } else {
      Swal.fire(
        "Announcement Deleted Successfully!",
        "Taking You Back.",
        "success"
      );
      fetchClassAnnouncements();
    }
  };

  useEffect(() => {
    if (userEmail) {
      fetchClassAnnouncements();
    }
  }, [userEmail]);

  return (
    <div className="addminheight">
      <TeacherSidebar />
      <div className="row">
        <div className="col-sm-4">
          <h1 className="fw-semibold text-center">Announcements</h1>
          <div className="fixheight">
            {loading ? (
              <LoadingSkeleton />
            ) : classAnnouncements.length > 0 ? (
              <>
                {classAnnouncements.map((avAnnouncements, index) => (
                  <div key={avAnnouncements.id}>
                    <p className="fw-semibold">
                      Announcement-{classAnnouncements.length - index}
                    </p>
                    <AnnouncementsCard
                      data={avAnnouncements}
                      deleteFunc={handleDelete}
                    />
                  </div>
                ))}
              </>
            ) : (
              <GlobalNoDataFound missingItem="Announcement" />
            )}
          </div>
        </div>
        <div className="col-sm">
          <h1 className="text-center fw-semibold">Announce Something</h1>
          <form className="p-4 shadow-lg rounded" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="Announcement Reason" className="form-label">
                Announcement Reason
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="About Computer Class"
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="Announcement" className="form-label">
                Announcement
              </label>
              <textarea
                type="text"
                className="form-control"
                placeholder="This is to inform that exams will be starting soon.Please be ready for giving your best."
                required
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="btn btn-success"
              disabled={announcing}
            >
              {announcing ? "Announcing..." : "Announce"}
            </button>
          </form>
        </div>
      </div>
      <GoToTop goto="/teacher/dashboard/classes/actions/announce" />
      <DashboardFooter url="/teacher/dashboard" />
    </div>
  );
};

export default Announce;
