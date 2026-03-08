import GlobalNoDataFound from "@/components/GlobalNoDataFound";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";

export const metadata = {
  title: "Report | Bridge To Genius",
  description: "Report Section Of Bridge To Genius",
};

const Report = () => {
  return (
    <div className="addminheight">
      <TeacherSidebar />
      <h1 className="text-center fw-semibold">Report</h1>
      <GlobalNoDataFound missingItem="Report" />
    </div>
  );
};

export default Report;
