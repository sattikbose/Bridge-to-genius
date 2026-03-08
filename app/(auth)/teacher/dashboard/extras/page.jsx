import GlobalNoDataFound from "@/components/GlobalNoDataFound";
import TeacherSidebar from "@/components/dashboard/TeacherSidebar";

export const metadata = {
  title: "Extras | Bridge To Genius",
  description: "Extras' Section Of Bridge To Genius",
};

const Extras = () => {
  return (
    <div className="addminheight">
      <TeacherSidebar />
      <h1 className="text-center fw-semibold">Extras</h1>
      <GlobalNoDataFound missingItem="Extra Items" />
    </div>
  );
};

export default Extras;
