"use client";

import { getClassAnnouncementById } from "@/components/FirebaseFunctions";
import GoToTop from "@/components/GoToTop";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const AnnouncementDetails = () => {
  const [metaTitle, setMetaTitle] = useState("");
  useEffect(() => {
    document.title = `${
      metaTitle.length > 0 ? "Viewing " + metaTitle : "Announcement Details"
    } | Bridge To Genius`;
    document.description =
      "Announcement Details From The Dashboard Of Bridge To Genius";
  }, [metaTitle]);

  const [loading, setLoading] = useState(true);
  const [announcementDetails, setAnnouncementDetails] = useState([]);
  const searchParams = useSearchParams();
  const aId = searchParams.get("aId");

  const fetchAnnouncementData = async () => {
    try {
      const classAnnouncementData = await getClassAnnouncementById(aId);
      if (classAnnouncementData.data) {
        const classAnnouncement = classAnnouncementData.data;
        setAnnouncementDetails(classAnnouncement);
        setMetaTitle(classAnnouncement.Reason);
      } else {
        console.log("Failed To Fetch Announcement Data");
      }
    } catch (err) {
      console.error("Error fetching announcement:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(
      timestamp.seconds * 1000 + timestamp.nanoseconds / 1000000
    );
    return date.toLocaleString();
  };

  useEffect(() => {
    fetchAnnouncementData();
  }, [aId]);

  return (
    <div className="addminheight">
      <TeacherSidebar />
      <div className="announcement-box bg-light-subtle p-5 rounded shadow-lg">
        {loading ? (
          <LoadingSkeleton />
        ) : (
          <div>
            <h1 className="fw-semibold text-center text-capitalize">
              {announcementDetails.Reason}
            </h1>
            <div className="lh-lg fw-semibold">
              <p className="text-end fst-italic">
                - Announced By {announcementDetails?.AnnouncedBy}
                <br />
                {announcementDetails?.AnnouncedAt
                  ? formatDate(announcementDetails?.AnnouncedAt)
                  : "N/A"}
              </p>
              <p className="text-center">{announcementDetails?.Announcement}</p>
            </div>
          </div>
        )}
      </div>
      <GoToTop goto="/teacher/dashboard/classes/actions/announce/details" />
      <DashboardFooter url="/teacher/dashboard" />
    </div>
  );
};

export default AnnouncementDetails;
