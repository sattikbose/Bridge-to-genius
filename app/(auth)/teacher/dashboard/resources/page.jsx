import GlobalNoDataFound from "@/components/GlobalNoDataFound";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";

export const metadata = {
  title: "Resources | Bridge To Genius",
  description: "Resource Section Of Bridge To Genius",
};

const Resources = () => {
  return (
    <div className="addminheight">
      <TeacherSidebar />
      <h1 className="text-center fw-semibold">Resources</h1>
      <GlobalNoDataFound missingItem="Resources" />
    </div>
  );
};

export default Resources;
