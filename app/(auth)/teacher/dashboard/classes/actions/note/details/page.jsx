"use client";

import { getClassNoteById } from "@/components/FirebaseFunctions";
import GoToTop from "@/components/GoToTop";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const NoteDetails = () => {
  const [metaTitle, setMetaTitle] = useState("");
  useEffect(() => {
    document.title = `${
      metaTitle.length > 0 ? "Viewing " + metaTitle : "Note Details"
    } | Bridge To Genius`;
    document.description =
      "Note Details From The Dashboard Of Bridge To Genius";
  }, [metaTitle]);

  const [loading, setLoading] = useState(true);
  const [noteDetails, setNoteDetails] = useState([]);
  const searchParams = useSearchParams();
  const nId = searchParams.get("nId");

  const fetchNoteData = async () => {
    try {
      const classNoteData = await getClassNoteById(nId);
      if (classNoteData.data) {
        const classNote = classNoteData.data;
        setNoteDetails(classNote);
        setMetaTitle(classNote.Title);
      } else {
        console.log("Failed To Fetch Note Data");
      }
    } catch (err) {
      console.error("Error fetching note:", err);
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
    fetchNoteData();
  }, [nId]);

  return (
    <div className="addminheight">
      <TeacherSidebar />
      <div className="note-box bg-light-subtle p-5 rounded shadow-lg">
        {loading ? (
          <LoadingSkeleton />
        ) : (
          <div>
            <h1 className="fw-semibold text-center text-capitalize">
              {noteDetails.Title}
            </h1>
            <div className="lh-lg fw-semibold">
              <p className="text-end fst-italic">
                - Created By {noteDetails?.CreatedBy}
                <br />
                {noteDetails?.CreatedAt
                  ? formatDate(noteDetails?.CreatedAt)
                  : "N/A"}
              </p>
              <p className="text-center">{noteDetails?.Note}</p>
            </div>
          </div>
        )}
      </div>
      <GoToTop goto="/teacher/dashboard/classes/actions/announce/details" />
      <DashboardFooter url="/teacher/dashboard" />
    </div>
  );
};

export default NoteDetails;
