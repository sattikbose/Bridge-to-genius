"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { auth, db, dbName, storage } from "./FirebaseConfig";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { deleteObject, ref } from "firebase/storage";

//   Student Sign Up
export const SignUpStudent = async (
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
) => {
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    const signUpRef = await addDoc(
      collection(db, dbName, "Students", "StudentsData"),
      {
        Name: name,
        Dob: dob,
        MobileNo: mobileNo,
        Email: email,
        Address: address,
        Degree: degree,
        Stream: stream,
        Institue: institute,
        StudentId: studentId,
        RegisteredAt: serverTimestamp(),
      }
    );
    // console.log("Document written with ID: ", signUpRef.id);
    return { data: signUpRef.id };
  } catch (e) {
    console.log("Error Signing Up", e);
    return { error: e.message };
  }
};

//   Teacher Sign Up
export const SignUpTeacher = async (
  name,
  dob,
  mobileNo,
  email,
  password,
  address,
  qualifications,
  experiences,
  achievements
) => {
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    const signUpRef = await addDoc(
      collection(db, dbName, "Teachers", "TeachersData"),
      {
        Name: name,
        Dob: dob,
        MobileNo: mobileNo,
        Email: email,
        Address: address,
        Qualifications: qualifications,
        Experiences: experiences,
        Achievements: achievements,
        RegisteredAt: serverTimestamp(),
      }
    );
    // console.log("Document written with ID: ", signUpRef.id);
    return { data: signUpRef.id };
  } catch (e) {
    console.log("Error Signing Up", e);
    return { error: e.message };
  }
};

// Get All Students
export const getAllStudents = async () => {
  try {
    const q = query(collection(db, dbName, "Students", "StudentsData"));
    const querySnapshot = await getDocs(q);
    const students = [];
    querySnapshot.forEach((doc) => {
      students.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    return { data: students };
  } catch (e) {
    console.error("Error Getting All Students", e);
    return { error: e.message };
  }
};

// Get All Teachers
export const getAllTeachers = async () => {
  try {
    const q = query(collection(db, dbName, "Teachers", "TeachersData"));
    const querySnapshot = await getDocs(q);
    const teachers = [];
    querySnapshot.forEach((doc) => {
      teachers.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    return { data: teachers };
  } catch (e) {
    console.error("Error Getting All Teachers", e);
    return { error: e.message };
  }
};

// Get All Classes
export const getAllClasses = async () => {
  try {
    const q = query(collection(db, dbName, "Classes", "ClassDatas"));
    const querySnapshot = await getDocs(q);
    const classes = [];
    querySnapshot.forEach((doc) => {
      classes.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    return { data: classes };
  } catch (e) {
    console.error("Error Getting All Classes", e);
    return { error: e.message };
  }
};

// Get All Notes
export const getAllClassNotes = async () => {
  try {
    const q = query(collection(db, dbName, "Notes", "NoteDatas"));
    const querySnapshot = await getDocs(q);
    const notes = [];
    querySnapshot.forEach((doc) => {
      notes.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    return { data: notes };
  } catch (e) {
    console.error("Error Getting All Notes", e);
    return { error: e.message };
  }
};
// Get Class By Its Id
export const getClassById = async (cId) => {
  try {
    const docRef = doc(db, dbName, "Classes", "ClassDatas", cId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      // console.log("Document data:", docSnap.data());
    } else {
      console.log("No Such Document Found!");
    }
    return { data: docSnap.data() };
  } catch (e) {
    console.error("Error Getting Required Class", e);
    return { error: e.message };
  }
};

// Get Class Note By Its Id
export const getClassNoteById = async (nId) => {
  try {
    const docRef = doc(db, dbName, "Notes", "NoteDatas", nId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      // console.log("Document data:", docSnap.data());
    } else {
      console.log("No Such Document Found!");
    }
    return { data: docSnap.data() };
  } catch (e) {
    console.error("Error Getting Required Announcement", e);
    return { error: e.message };
  }
};

// Create Note
export const createClassNote = async (title, note, classId, creator) => {
  try {
    const docRef = await addDoc(collection(db, dbName, "Notes", "NoteDatas"), {
      Title: title,
      Note: note,
      ClassId: classId,
      CreatedBy: creator,
      CreatedAt: serverTimestamp(),
    });
    // console.log("Document written with ID: ", docRef.id);
    return { data: docRef.id };
  } catch (e) {
    console.log("Error Creating Note", e);
    return { error: e.message };
  }
};

// Join Class
export const joinClass = async (
  className,
  teacher,
  room,
  section,
  subject,
  studentEmail,
  classCode
) => {
  try {
    const docRef = await addDoc(
      collection(db, dbName, "Joinees", "JoineeDatas"),
      {
        ClassName: className,
        ClassTeacher: teacher,
        ClassroomNo: room,
        Section: section,
        Subject: subject,
        StudentEmail: studentEmail,
        ClassId: classCode,
        JoinedAt: serverTimestamp(),
      }
    );
    // console.log("Document written with ID: ", docRef.id);
    return { data: docRef.id };
  } catch (e) {
    console.log("Error Joining Class", e);
    return { error: e.message };
  }
};

// Get All Joined Classes
export const getAllJoinedClasses = async () => {
  try {
    const q = query(collection(db, dbName, "Joinees", "JoineeDatas"));
    const querySnapshot = await getDocs(q);
    const notes = [];
    querySnapshot.forEach((doc) => {
      notes.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    return { data: notes };
  } catch (e) {
    console.error("Error Getting All Joinees", e);
    return { error: e.message };
  }
};

// Create Resources
export const createClassResource = async (
  fileId,
  fileName,
  fileSize,
  resLink,
  classId,
  creator
) => {
  try {
    const docRef = await addDoc(
      collection(db, dbName, "Resources", "ResourceDatas"),
      {
        FileId: fileId,
        FileName: fileName,
        FileSize: fileSize,
        ResourceLink: resLink,
        ClassId: classId,
        UploadedBy: creator,
        UploadedAt: serverTimestamp(),
      }
    );
    // console.log("Document written with ID: ", docRef.id);
    return { data: docRef.id };
  } catch (e) {
    console.log("Error Creating Resource", e);
    return { error: e.message };
  }
};

// Get All Resources
export const getAllResources = async () => {
  try {
    const q = query(collection(db, dbName, "Resources", "ResourceDatas"));
    const querySnapshot = await getDocs(q);
    const notes = [];
    querySnapshot.forEach((doc) => {
      notes.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    return { data: notes };
  } catch (e) {
    console.error("Error Getting All Resources", e);
    return { error: e.message };
  }
};

// Edit Class Note
export const editClassNote = async (title, note, user, nId) => {
  try {
    const categoryRef = doc(db, dbName, "Notes", "NoteDatas", nId);
    await updateDoc(categoryRef, {
      Title: title,
      Note: note,
      UpdatedBy: user,
      UpdatedAt: serverTimestamp(),
    });
    // console.log("Document written with ID: ", docRef.id);
    return { data: `Class Note Updated Successfully!` };
  } catch (e) {
    console.log("Error Updating Class Note", e);
    return { error: e.message };
  }
};

// Delete Note
export const deleteClassNote = async (noteId) => {
  try {
    const docRef = doc(db, dbName, "Notes", "NoteDatas", noteId);
    await deleteDoc(docRef);
    return { data: "Deleted Successfully" };
  } catch (e) {
    console.error("Error Getting Required Note", e);
    return { error: e.message };
  }
};

// Create Class
export const createClass = async (name, section, subject, room, user) => {
  try {
    const docRef = await addDoc(
      collection(db, dbName, "Classes", "ClassDatas"),
      {
        ClassName: name,
        Section: section,
        Subject: subject,
        Room: room,
        CreatedBy: user,
        CreatedAt: serverTimestamp(),
      }
    );
    // console.log("Document written with ID: ", docRef.id);
    return { data: docRef.id };
  } catch (e) {
    console.log("Error Creating Class", e);
    return { error: e.message };
  }
};

// Get All Class Announcements
export const getAllClassAnnouncements = async () => {
  try {
    const q = query(
      collection(db, dbName, "ClassAnnouncements", "ClassAnnouncementDatas")
    );
    const querySnapshot = await getDocs(q);
    const classes = [];
    querySnapshot.forEach((doc) => {
      classes.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    return { data: classes };
  } catch (e) {
    console.error("Error Getting All Class Announcements", e);
    return { error: e.message };
  }
};

// Get Class Announcement By Its Id
export const getClassAnnouncementById = async (aId) => {
  try {
    const docRef = doc(
      db,
      dbName,
      "ClassAnnouncements",
      "ClassAnnouncementDatas",
      aId
    );
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      // console.log("Document data:", docSnap.data());
    } else {
      console.log("No Such Document Found!");
    }
    return { data: docSnap.data() };
  } catch (e) {
    console.error("Error Getting Required Announcement", e);
    return { error: e.message };
  }
};
// Create Class Announcements
export const createClassAnnouncements = async (reason, msg, cId, userEmail) => {
  try {
    const docRef = await addDoc(
      collection(db, dbName, "ClassAnnouncements", "ClassAnnouncementDatas"),
      {
        Reason: reason,
        Announcement: msg,
        AnnouncementForClass: cId,
        AnnouncedBy: userEmail,
        AnnouncedAt: serverTimestamp(),
      }
    );
    // console.log("Document written with ID: ", docRef.id);
    return { data: docRef.id };
  } catch (e) {
    console.log("Error Creating Class Announcements", e);
    return { error: e.message };
  }
};

// Edit Class Announcement
export const editClassAnnouncement = async (reason, msg, userEmail, aId) => {
  try {
    const categoryRef = doc(
      db,
      dbName,
      "ClassAnnouncements",
      "ClassAnnouncementDatas",
      aId
    );
    await updateDoc(categoryRef, {
      Reason: reason,
      Announcement: msg,
      UpdatedBy: userEmail,
      UpdatedAt: serverTimestamp(),
    });
    // console.log("Document written with ID: ", docRef.id);
    return { data: `Class Announcement Updated Successfully!` };
  } catch (e) {
    console.log("Error Updating Class Announcement", e);
    return { error: e.message };
  }
};

// Delete Announcement
export const deleteAnnouncement = async (aId) => {
  try {
    const docRef = doc(
      db,
      dbName,
      "ClassAnnouncements",
      "ClassAnnouncementDatas",
      aId
    );
    await deleteDoc(docRef);
    return { data: "Deleted Successfully" };
  } catch (e) {
    console.error("Error Getting Required Announcement", e);
    return { error: e.message };
  }
};

//   User Sign In
export const UserSignIn = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    return { data: "Signed In" };
  } catch (e) {
    const match = e.message.match(/auth\/(.*?)\)/);
    const errorMessage = match ? match[1] : e.message;
    console.log("Error Signing In", errorMessage);
    return { error: errorMessage.toUpperCase() };
  }
};

// Get Logged In User Data
export const getLoggedInUserData = () => {
  return new Promise((resolve, reject) => {
    try {
      onAuthStateChanged(auth, (user) => {
        if (user) {
          resolve({ data: user });
          authEmail = user.email;
        } else {
          reject({ error: "User Not Logged In!" });
        }
      });
    } catch (e) {
      console.error("Error getting user data", e);
      reject({ error: e.message });
    }
  });
};

// Logout User
export const logOutUser = async () => {
  try {
    await signOut(auth);
    localStorage.removeItem("Email");
    localStorage.removeItem("UserType");
    return { data: "Logout Successful" };
  } catch (error) {
    return { error: error.message };
  }
};

// Get All Comments
export const getAllComments = async () => {
  try {
    const q = query(collection(db, dbName, "Comments", "CommentDatas"));
    const querySnapshot = await getDocs(q);
    const comments = [];
    querySnapshot.forEach((doc) => {
      comments.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    return { data: comments };
  } catch (e) {
    console.error("Error Getting All Comments", e);
    return { error: e.message };
  }
};

// Send Message
export const sendMessage = async (name, mobileNo, email, subject, message) => {
  try {
    const docRef = await addDoc(
      collection(db, dbName, "Comments", "CommentDatas"),
      {
        Name: name,
        MobileNo: mobileNo,
        SentBy: email,
        Subject: subject,
        Message: message,
        SentAt: serverTimestamp(),
      }
    );
    // console.log("Document written with ID: ", docRef.id);
    return { data: docRef.id };
  } catch (e) {
    console.log("Error Creating Category", e);
    return { error: e.message };
  }
};

// Get All Todos
export const getAllTodos = async () => {
  try {
    const q = query(collection(db, dbName, "Todos", "TodoDatas"));
    const querySnapshot = await getDocs(q);
    const comments = [];
    querySnapshot.forEach((doc) => {
      comments.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    return { data: comments };
  } catch (e) {
    console.error("Error Getting All Todos", e);
    return { error: e.message };
  }
};

// Create Todo
export const createTodo = async (todo, user, cId) => {
  try {
    const docRef = await addDoc(collection(db, dbName, "Todos", "TodoDatas"), {
      Todo: todo,
      CreatedBy: user,
      ClassId: cId,
      CreatedAt: serverTimestamp(),
    });
    // console.log("Document written with ID: ", docRef.id);
    return { data: docRef.id };
  } catch (e) {
    console.log("Error Creating Category", e);
    return { error: e.message };
  }
};
// Delete Todo
export const deleteTodo = async (todoId) => {
  try {
    const docRef = doc(db, dbName, "Todos", "TodoDatas", todoId);
    await deleteDoc(docRef);
    return { data: "Deleted Successfully" };
  } catch (e) {
    console.error("Error Getting Required Todo", e);
    return { error: e.message };
  }
};

// Get Category With Id
export const getCategoryById = async (catId) => {
  try {
    const docRef = doc(db, dbName, "Categories", "CategoriesData", catId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      // console.log("Document data:", docSnap.data());
    } else {
      console.log("No Such Document Found!");
    }
    return { data: docSnap.data() };
  } catch (e) {
    console.error("Error Getting Required Category", e);
    return { error: e.message };
  }
};

// Get All Photos
export const getAllPhotos = async () => {
  try {
    const q = query(collection(db, dbName, "Photos", "PhotosData"));
    const querySnapshot = await getDocs(q);
    const photos = [];
    querySnapshot.forEach((doc) => {
      photos.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    return { data: photos };
  } catch (e) {
    console.error("Error Getting Required Photos", e);
    return { error: e.message };
  }
};

// Edit Category
export const editCategory = async (name, status, userEmail, catId) => {
  try {
    const categoryRef = doc(db, dbName, "Categories", "CategoriesData", catId);
    await updateDoc(categoryRef, {
      Name: name,
      Status: status,
      UpdatedBy: userEmail,
      UpdatedAt: serverTimestamp(),
    });
    // console.log("Document written with ID: ", docRef.id);
    return { data: `Updated ${name} Successfully!` };
  } catch (e) {
    console.log("Error Creating Category", e);
    return { error: e.message };
  }
};

// Delete Category
export const deleteCategory = async (catId) => {
  try {
    const docRef = doc(db, dbName, "Categories", "CategoriesData", catId);
    await deleteDoc(docRef);
    return { data: "Deleted Successfully" };
  } catch (e) {
    console.error("Error Getting Required Category", e);
    return { error: e.message };
  }
};

// Delete Photos From Category
export const deletePhotosFromCategory = async (imageId, photoUrl) => {
  try {
    // Delete from db
    const docRef = doc(db, dbName, "Photos", "PhotosData", imageId);
    await deleteDoc(docRef);
    // Delete the photo from storage
    const photoRef = ref(storage, photoUrl);
    await deleteObject(photoRef);
    return { data: "Deleted Successfully" };
  } catch (e) {
    console.error("Error Getting Required Data To Delete", e);
    return { error: e.message };
  }
};
