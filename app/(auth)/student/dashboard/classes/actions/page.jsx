import GoToTop from "@/components/GoToTop";
import DashboardFooter from "@/components/dashboard/DashboardFooter";
import DashboardItemCards from "@/components/dashboard/DashboardItemCards";
import StudentDashboardClassItems from "@/components/dashboard/StudentDashboardClassItems";
import StudentSidebar from "@/components/dashboard/StudentSidebar";

export const metadata = {
  title: "Class Details | Bridge To Genius",
  description: "Class Details From Student Dashboard Of Bridge To Genius",
};

const CreateSomething = () => {
  return (
    <div className="addminheight">
      <StudentSidebar />
      <h1 className="text-center fw-semibold">Class Information</h1>
      <div className="row">
        {StudentDashboardClassItems.map((item, index) => (
          <DashboardItemCards key={index} data={item} />
        ))}
      </div>
      <GoToTop goto="#" />
      <DashboardFooter url="/student/dashboard" />
    </div>
  );
};

export default CreateSomething;
