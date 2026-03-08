import GoToTop from "@/components/GoToTop";
import TodoModal from "@/components/TodoModal";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";

export const metadata = {
  title: "Todo | Bridge To Genius",
  description: "Create A Todo From Teacher Dashboard Of Bridge To Genius",
};

const Todo = () => {
  return (
    <div className="addminheight">
      <TeacherSidebar />
      <h1 className="text-center fw-semibold">Create A Todo For This Class</h1>
      <TodoModal />
      <GoToTop goto="/teacher/dashboard/classes/actions/todo" />
      <DashboardFooter url="/teacher/dashboard" />
    </div>
  );
};

export default Todo;
