import GlobalNoDataFound from "@/components/GlobalNoDataFound";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";

export const metadata = {
  title: "Evaluate | Bridge To Genius",
  description: "Evaluate Section Of Bridge To Genius",
};

const Evaluate = () => {
  return (
    <div className="addminheight">
      <TeacherSidebar />
      <h1 className="text-center fw-semibold">Evaluate</h1>
      <GlobalNoDataFound missingItem="Paper/Assignment" />
    </div>
  );
};

export default Evaluate;
