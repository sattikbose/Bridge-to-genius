import createImg from "@/img/create.webp";
import scheduleImg from "@/img/schedule.webp";
import resourcesImg from "@/img/resources.webp";
import evaluateimg from "@/img/check.webp";
import reportsimg from "@/img/reports.webp";
import extrasimg from "@/img/extras.webp";

const StudentDashboardItems = [
  {
    id: "1",
    title: "Classes",
    desc: "View your classes.",
    photo: createImg,
    gotoLink: "/student/dashboard/classes",
  },
  {
    id: "2",
    title: "Join A Class",
    desc: "Join a class now.",
    photo: scheduleImg,
    gotoLink: "/student/dashboard/classes/join",
  },
  // {
  //   id: "2",
  //   title: "Schedule",
  //   desc: "Create or get all your schedules here.",
  //   photo: scheduleImg,
  //   gotoLink: "/teacher/dashboard/schedule",
  // },
  // {
  //   id: "3",
  //   title: "Resources",
  //   desc: "See all your resources here.",
  //   photo: resourcesImg,
  //   gotoLink: "/teacher/dashboard/resources",
  // },
  // {
  //   id: "4",
  //   title: "Evaluate Paper/Assignment",
  //   desc: "Get all the papers and assignments of your students here.",
  //   photo: evaluateimg,
  //   gotoLink: "/teacher/dashboard/evaluate",
  // },
  // {
  //   id: "5",
  //   title: "Reports/Analytics",
  //   desc: "Get all reports and overall glimpse from here.",
  //   photo: reportsimg,
  //   gotoLink: "/teacher/dashboard/report",
  // },
  // {
  //   id: "6",
  //   title: "Extras",
  //   desc: "Get all available tools, guides, articles etc. from here.",
  //   photo: extrasimg,
  //   gotoLink: "/teacher/dashboard/extras",
  // },
];

export default StudentDashboardItems;
