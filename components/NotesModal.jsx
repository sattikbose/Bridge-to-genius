"use client";

import {
  createClassNote,
  createClassResource,
  deleteClassNote,
  getAllClassNotes,
  getAllResources,
} from "@/components/FirebaseFunctions";
import { storage } from "./FirebaseConfig";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import GlobalNoDataFound from "@/components/GlobalNoDataFound";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import NotesCard from "@/components/dashboard/NotesCard";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import ResourcesCard from "./dashboard/ResourcesCard";

const NotesModal = () => {
  const [userEmail, setUserEmail] = useState("");
  // const [userType, setUserType] = useState("");
  const [classNotes, setClassNotes] = useState([]);
  const [classResources, setClassResources] = useState([]);
  const searchParams = useSearchParams();
  const cId = searchParams.get("cId");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [fileStatuses, setFileStatuses] = useState([]);
  const [creating, setCreating] = useState(false);
  const [loading, setLoading] = useState(true);

  const generateRandomNumber = () => Math.floor(1000 + Math.random() * 9000);

  const handleUpload = async (e) => {
    e.preventDefault();
    setIsUploading(true);
    const files = e.target[0].files;

    // Reset statuses for new upload session
    setFileStatuses([]);

    const uploadPromises = Array.from(files).map((file, index) => {
      // if (file.size > 3 * 1024 * 1024) {
      //   Swal.fire(
      //     "File too large",
      //     `${file.name} is larger than 3MB and will not be uploaded.`,
      //     "error"
      //   );
      //   return Promise.reject(new Error(`${file.name} is too large`));
      // }

      const storageRef = ref(storage, `${cId}/` + file.name);
      const metadata = { contentType: file.type };
      const uploadTask = uploadBytesResumable(storageRef, file, metadata);

      // Initialize status for this file
      setFileStatuses((prevStatuses) => [
        ...prevStatuses,
        { name: file.name, progress: 0, completed: false, url: "" },
      ]);

      return new Promise((resolve, reject) => {
        uploadTask.on(
          "state_changed",
          (snapshot) => {
            const progress =
              (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            // Update progress for this file
            setFileStatuses((prevStatuses) =>
              prevStatuses.map((status) =>
                status.name === file.name ? { ...status, progress } : status
              )
            );
          },
          (error) => {
            console.error("Error uploading: ", error);
            Swal.fire("Failed To Upload", `${error.message}`, "error");
            reject(error);
          },
          () => {
            getDownloadURL(uploadTask.snapshot.ref).then(
              async (downloadURL) => {
                // console.log("File available at", downloadURL);
                // Generate a unique file ID
                const fileId = `BTGR-${generateRandomNumber()}`;

                try {
                  // Attempt to add the photo's details to the category in the database
                  const { data, error } = await createClassResource(
                    fileId,
                    file.name,
                    file.size,
                    downloadURL,
                    cId,
                    userEmail
                  );

                  // Check if the database operation returned an error
                  if (error) {
                    console.error("Failed to upload file:", error);
                    Swal.fire("Upload Failed", `${error.message}`, "error");
                    reject(
                      new Error(
                        `Upload failed for ${file.name}: ${error.message}`
                      )
                    ); // Use reject to indicate promise failure
                  } else {
                    // Handle successful database operation
                    // console.log("Photo successfully added to category:", data);
                    resolve(downloadURL);
                  }
                } catch (err) {
                  // Catch and handle any unexpected errors during the upload process
                  console.error("Unexpected error during upload:", err);
                  Swal.fire(
                    "Unexpected Error",
                    "An unexpected error occurred during the upload process.",
                    "error"
                  );
                  reject(err); // Use reject to indicate promise failure
                }
              }
            );
          }
        );
      });
    });
    Promise.all(uploadPromises)
      .then(() => {
        setIsUploading(false);
        Swal.fire(
          "Upload Successful",
          "Your file has been successfully uploaded and added to the db.",
          "success"
        );
        window.location.reload();
      })
      .catch(() => setIsUploading(false));
  };

  useEffect(() => {
    document.title = "Create Or Upload Notes | Bridge To Genius";
    document.description =
      "Create Or Upload Notes From Teacher Dashboard Of Bridge To Genius";
    const userEmail = localStorage.getItem("Email");
    setUserEmail(userEmail);
    // const userT = localStorage.getItem("UserType");
    // setUserType(userT);
  }, []);

  const fetchClassNotes = async () => {
    setLoading(true);
    try {
      const allNotes = await getAllClassNotes();
      if (allNotes.data) {
        const userNotes = allNotes.data
          .filter(
            (noteItem) =>
              noteItem.CreatedBy === userEmail && noteItem.ClassId === cId
          )
          .sort((a, b) => b.CreatedAt.seconds - a.CreatedAt.seconds);
        setClassNotes(userNotes);
      } else {
        console.log("Failed To Fetch All Notes");
      }
    } catch (err) {
      console.error("Error fetching notes:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchClassResources = async () => {
    setLoading(true);
    try {
      const allResources = await getAllResources();
      if (allResources.data) {
        const userResources = allResources.data
          .filter(
            (noteItem) =>
              noteItem.UploadedBy === userEmail && noteItem.ClassId === cId
          )
          .sort((a, b) => b.UploadedAt.seconds - a.UploadedAt.seconds);
        setClassResources(userResources);
      } else {
        console.log("Failed To Fetch All Resources");
      }
    } catch (err) {
      console.error("Error fetching resources:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      const classNoteExists = classNotes.some(
        (avClassNote) =>
          avClassNote.Title.trim().toLowerCase() ===
            title.trim().toLowerCase() &&
          avClassNote.Note.trim().toLowerCase() === note.trim().toLowerCase() &&
          avClassNote.NoteForClass.trim().toLowerCase() ===
            cId.trim().toLowerCase() &&
          avClassNote.CreatedBy.trim().toLowerCase() ===
            userEmail.trim().toLowerCase()
      );
      if (classNoteExists) {
        Swal.fire(
          "Class Note Exists!",
          "A Class Note With The Same Data Already Exists. Please Check Your Created Class Notes...",
          "error"
        );
        setCreating(false);
        return;
      }
      const response = await createClassNote(title, note, cId, userEmail);
      if (response.data) {
        Swal.fire(`Created Successfully!`, `Taking You Back...`, "success");
        fetchClassNotes();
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
      setCreating(false);
      setTitle("");
      setNote("");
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
        deleteClassNoteCall(aId);
      }
    });
  };

  const deleteClassNoteCall = async (id) => {
    const response = await deleteClassNote(id);
    if (response.error) {
      Swal.fire("Failed To Delete This Note!", "Please Try Again.", "error");
    } else {
      Swal.fire("Note Deleted Successfully!", "Taking You Back.", "success");
      fetchClassNotes();
    }
  };

  useEffect(() => {
    if (userEmail) {
      fetchClassNotes();
      fetchClassResources();
    }
  }, [userEmail]);

  return (
    <div className="addminheight">
      <TeacherSidebar />
      <div className="row">
        <div className="col-sm-4">
          <h1 className="fw-semibold text-center">Your Notes</h1>
          <div className="fixheight">
            {loading ? (
              <LoadingSkeleton />
            ) : classNotes.length > 0 ? (
              <>
                {classNotes.map((avNotes, index) => (
                  <div key={avNotes.id}>
                    <p className="fw-semibold">
                      Note-{classNotes.length - index}
                    </p>
                    <NotesCard data={avNotes} deleteFunc={handleDelete} />
                  </div>
                ))}
              </>
            ) : (
              <GlobalNoDataFound missingItem="Note" />
            )}
          </div>
        </div>
        <div className="col-sm">
          <h1 className="text-center fw-semibold">Create A New Note Here</h1>
          <form className="p-4 shadow-lg rounded" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="Title" className="form-label">
                Title
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Chapter-1 Frequency"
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
                placeholder="It is the number of times something happens in a particular period..."
                required
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="btn btn-success"
              disabled={creating}
            >
              {creating ? "Creating..." : "Create"}
            </button>
          </form>
        </div>
      </div>
      <div className="row mt-5">
        <h1 className="text-center fw-semibold">Resources</h1>
        <div className="col-sm">
          <form onSubmit={handleUpload}>
            <div className="mb-3">
              <h3 htmlFor="files" className="form-label">
                Choose Files
              </h3>
              <input
                type="file"
                className="form-control"
                id="files"
                name="files"
                required
                multiple
              />
            </div>
            <button
              type="submit"
              className="btn btn-success"
              disabled={isUploading}
            >
              {isUploading ? "Uploading..." : "Upload"}
            </button>
          </form>
          {fileStatuses.map((file, index) => (
            <div key={index} className="mt-2">
              <p className="fw-semibold">
                {file.name}:{" "}
                <span className="text-success">
                  {file.progress.toFixed(2)}%
                </span>
              </p>
            </div>
          ))}
        </div>
        <div className="col-sm">
          <h3 className="text-center fw-semibold">Your Uploaded Files</h3>
          <div className="fixheight">
            {loading ? (
              <LoadingSkeleton />
            ) : classResources.length > 0 ? (
              <>
                {classResources.map((avResources, index) => (
                  <div key={avResources.id}>
                    <p className="fw-semibold">
                      Resource-{classResources.length - index}
                    </p>
                    <ResourcesCard
                      data={avResources}
                      deleteFunc={handleDelete}
                    />
                  </div>
                ))}
              </>
            ) : (
              <GlobalNoDataFound missingItem="Note" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesModal;
