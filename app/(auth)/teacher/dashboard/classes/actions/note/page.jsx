import GoToTop from "@/components/GoToTop";
import NotesModal from "@/components/NotesModal";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";

export const metadata = {
  title: "Note | Bridge To Genius",
  description: "Create A Note From Teacher Dashboard Of Bridge To Genius",
};

const Note = () => {
  return (
    <div className="addminheight">
      <TeacherSidebar />
      <h1 className="text-center fw-semibold">Create Or Upload Notes</h1>
      <NotesModal/>
      <GoToTop goto="/teacher/dashboard/classes/actions/note" />
      <DashboardFooter url="/teacher/dashboard" />
    </div>
  );
};

export default Note;
