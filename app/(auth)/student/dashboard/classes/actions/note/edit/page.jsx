"use client";

import {
  editClassNote,
  getClassNoteById,
} from "@/components/FirebaseFunctions";
import GoToTop from "@/components/GoToTop";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

const EditNote = () => {
  const [userEmail, setUserEmail] = useState("");
  // const [userType, setUserType] = useState("");
  const searchParams = useSearchParams();
  const nId = searchParams.get("nId");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [updating, setUpdating] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const [metaTitle, setMetaTitle] = useState("");
  useEffect(() => {
    document.title = `${
      metaTitle.length > 0 ? "Editing " + metaTitle : "Edit Note"
    } | Bridge To Genius`;
    document.description =
      "Edit Note From Teacher Dashboard Of Bridge To Genius";
    const userEmail = localStorage.getItem("Email");
    setUserEmail(userEmail);
    // const userT = localStorage.getItem("UserType");
    // setUserType(userT);
  }, [metaTitle]);

  const fetchClassNoteData = async () => {
    try {
      const allNotes = await getClassNoteById(nId);
      if (allNotes.data) {
        const userNotes = allNotes.data;
        // console.log(userNotes);
        setMetaTitle(userNotes?.Title);
        setTitle(userNotes?.Title);
        setNote(userNotes?.Note);
      } else {
        console.log("Failed To Fetch Note Data");
      }
    } catch (err) {
      console.error("Error fetching notes:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      const response = await editClassNote(title, note, userEmail, nId);
      if (response.data) {
        Swal.fire(
          `Note Updated Successfully!`,
          `Taking You Back...`,
          "success"
        );
        router.back();
      } else {
        Swal.fire(
          "We Were Unable To Update This Note!",
          `${response.error}. Please Try Again...`,
          "error"
        );
      }
    } catch (err) {
      console.log(err);
    } finally {
      setUpdating(false);
      setTitle("");
      setNote("");
    }
  };

  useEffect(() => {
    if (userEmail) {
      fetchClassNoteData();
    }
  }, [userEmail, nId]);

  return (
    <div className="addminheight">
      <TeacherSidebar />
      <h1 className="text-center fw-semibold">Edit Note</h1>
      {loading ? (
        <LoadingSkeleton />
      ) : (
        <form className="p-4 shadow-lg rounded" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="Title" className="form-label">
              Title
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="About Computer Class"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="Note" className="form-label">
              Note
            </label>
            <textarea
              type="text"
              className="form-control"
              rows={5}
              placeholder="It is the number of times something happens in a particular period...."
              required
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-success" disabled={updating}>
            {updating ? "Updating..." : "Update"}
          </button>
        </form>
      )}
      <GoToTop goto="/teacher/dashboard/classes/actions/note" />
      <DashboardFooter url="/teacher/dashboard" />
    </div>
  );
};

export default EditNote;
