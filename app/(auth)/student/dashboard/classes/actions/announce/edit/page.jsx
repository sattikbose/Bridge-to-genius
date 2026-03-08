"use client";

import {
  editClassAnnouncement,
  getClassAnnouncementById,
} from "@/components/FirebaseFunctions";
import GoToTop from "@/components/GoToTop";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

const EditAnnounce = () => {
  const [userEmail, setUserEmail] = useState("");
  // const [userType, setUserType] = useState("");
  const searchParams = useSearchParams();
  const aId = searchParams.get("aId");
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");
  const [announcing, setAnnouncing] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const [metaTitle, setMetaTitle] = useState("");
  useEffect(() => {
    document.title = `${
      metaTitle.length > 0 ? "Editing " + metaTitle : "Edit Note"
    } | Bridge To Genius`;
    document.description =
      "Edit Announcement From Teacher Dashboard Of Bridge To Genius";
    const userEmail = localStorage.getItem("Email");
    setUserEmail(userEmail);
    // const userT = localStorage.getItem("UserType");
    // setUserType(userT);
  }, [metaTitle]);

  const fetchClassAnnouncementData = async () => {
    try {
      const allAnnouncements = await getClassAnnouncementById(aId);
      if (allAnnouncements.data) {
        const userAnnouncements = allAnnouncements.data;
        // console.log(userAnnouncements);
        setMetaTitle(userAnnouncements?.Reason);
        setReason(userAnnouncements?.Reason);
        setMsg(userAnnouncements?.Announcement);
      } else {
        console.log("Failed To Fetch Announcement Data");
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
      const response = await editClassAnnouncement(reason, msg, userEmail, aId);
      if (response.data) {
        Swal.fire(
          `Announcement Updated Successfully!`,
          `Taking You Back...`,
          "success"
        );
        router.back();
      } else {
        Swal.fire(
          "We Were Unable To Update This Announcement!",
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

  useEffect(() => {
    if (userEmail) {
      fetchClassAnnouncementData();
    }
  }, [userEmail]);

  return (
    <div className="addminheight">
      <TeacherSidebar />
      <h1 className="text-center fw-semibold">Edit Announcement</h1>
      {loading ? (
        <LoadingSkeleton />
      ) : (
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
      )}
      <GoToTop goto="/teacher/dashboard/classes/actions/announce" />
      <DashboardFooter url="/teacher/dashboard" />
    </div>
  );
};

export default EditAnnounce;
