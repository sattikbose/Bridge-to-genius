import GoToTop from "@/components/GoToTop";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";

export const metadata = {
  title: "Quiz | Bridge To Genius",
  description: "Create An Quiz From Teacher Dashboard Of Bridge To Genius",
};

const Quiz = () => {
  return (
    <div className="addminheight">
      <TeacherSidebar />
      <h1 className="text-center fw-semibold">Create An Quiz</h1>
      <GoToTop goto="/teacher/dashboard/classes/actions/quiz" />
      <DashboardFooter url="/teacher/dashboard" />
    </div>
  );
};

export default Quiz;
