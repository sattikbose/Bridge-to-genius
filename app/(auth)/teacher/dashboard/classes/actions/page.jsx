import GoToTop from "@/components/GoToTop";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import DashboardItemCards from "@/components/dashboard/DashboardItemCards";
import TeacherDashboardCreateItems from "@/components/dashboard/TeacherDashboardCreateItems";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";

export const metadata = {
  title: "Create Something | Bridge To Genius",
  description: "Create Something From Teacher Dashboard Of Bridge To Genius",
};

const CreateSomething = () => {
  return (
    <div className="addminheight">
      <TeacherSidebar />
      <h1 className="text-center fw-semibold">
        Create Something For This Class
      </h1>
      <div className="row">
        {TeacherDashboardCreateItems.map((item, index) => (
          <DashboardItemCards key={index} data={item} />
        ))}
      </div>
      <GoToTop goto="/teacher/dashboard/create" />
      <DashboardFooter url="/teacher/dashboard" />
    </div>
  );
};

export default CreateSomething;
