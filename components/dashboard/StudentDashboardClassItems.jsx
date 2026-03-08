import quizImg from "@/img/quiz.webp";
import examImg from "@/img/exam.webp";
import announcementimg from "@/img/announcement.webp";
import todosImg from "@/img/todos.webp";
import notesImg from "@/img/notes.webp";

const StudentDashboardClassItems = [
  {
    id: "1",
    title: "Announcements",
    desc: "Get All The Announcements.",
    photo: announcementimg,
    gotoLink: "/student/dashboard/classes/actions/announce",
  },
  // {
  //   id: "2",
  //   title: "Create Quizzes",
  //   desc: "Create Quizzes For Your Courses.",
  //   photo: quizImg,
  //   gotoLink: "/teacher/dashboard/classes/actions/quiz",
  // },
  // {
  //   id: "3",
  //   title: "Create Exam Papers",
  //   desc: "Create Exam Papers For Your Courses.",
  //   photo: examImg,
  //   gotoLink: "/teacher/dashboard/classes/actions/exam-paper",
  // },
  {
    id: "4",
    title: "Create Todos",
    desc: "Create A Todo For You.",
    photo: todosImg,
    gotoLink: "/student/dashboard/classes/actions/todo",
  },
  {
    id: "5",
    title: "Create Notes",
    desc: "Create Some Notes For You.You Can Share This With Someone Else Also.",
    photo: notesImg,
    gotoLink: "/student/dashboard/classes/actions/note",
  },
];

export default StudentDashboardClassItems;
