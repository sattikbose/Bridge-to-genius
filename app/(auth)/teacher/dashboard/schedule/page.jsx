import GlobalNoDataFound from "@/components/GlobalNoDataFound";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";

export const metadata = {
  title: "Schedule | Bridge To Genius",
  description: "Schedule Section Of Bridge To Genius",
};

const Schedule = () => {
  return (
    <div className="addminheight">
      <TeacherSidebar />
      <h1 className="text-center fw-semibold">Schedule</h1>
      <GlobalNoDataFound missingItem="Schedule" />
    </div>
  );
};

export default Schedule;
