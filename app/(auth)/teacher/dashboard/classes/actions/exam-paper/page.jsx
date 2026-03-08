import GoToTop from "@/components/GoToTop";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";

export const metadata = {
  title: "Exam Paper | Bridge To Genius",
  description:
    "Create An Exam Paper From Teacher Dashboard Of Bridge To Genius",
};

const ExamPaper = () => {
  return (
    <div className="addminheight">
      <TeacherSidebar />
      <h1 className="text-center fw-semibold">Create An Exam Paper</h1>
      <GoToTop goto="/teacher/dashboard/classes/actions/exam-paper" />
      <DashboardFooter url="/teacher/dashboard" />
    </div>
  );
};

export default ExamPaper;
