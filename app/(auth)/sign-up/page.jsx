import Image from "next/image";
import teacher from "@/img/teacher.webp";
import student from "@/img/student.webp";
import GoToTop from "@/components/GoToTop";
import TeacherSignUpModal from "@/components/sign-up/TeacherSignUpModal";
import StudentSignUpModal from "@/components/sign-up/StudentSignUpModal";

export const metadata = {
  title: "Sign Up | Bridge To Genius",
  description: "Sign Up To Bridge To Genius",
};

const SignUp = () => {
  return (
    <main className="addminheight">
      <div className="row">
        <h1 className="text-center fw-semibold">
          Sign Up To Bridge To Genius Platform
        </h1>
        <div className="col-sm">
          <div className="card maincard m-2">
            <Image
              src={teacher}
              className="card-img-top"
              alt="Teacher Sign Up"
              id="animateimg2"
              placeholder="blur"
              priority
            />
            <div className="card-body">
              <h5 className="card-title fw-semibold">Teacher's Sign Up</h5>
              <p className="card-text">
                If You Are A Teacher Then Please Click On This To Sign Up To Our
                Teacher's Portal.
              </p>
              <button
                type="button"
                className="btn btn-success"
                data-bs-toggle="modal"
                data-bs-target="#teacherModal"
              >
                Sign Up
              </button>
              <div
                className="modal fade"
                id="teacherModal"
                tabIndex="-1"
                aria-labelledby="teacherModal"
                aria-hidden="true"
              >
                <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-xl">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h1 className="modal-title fs-5">Teacher Sign Up</h1>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      ></button>
                    </div>
                    <div className="modal-body">
                      <TeacherSignUpModal />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm">
          <div className="card maincard m-2">
            <Image
              src={student}
              className="card-img-top"
              alt="Student Sign Up"
              id="animateimg"
              placeholder="blur"
              priority
            />
            <div className="card-body">
              <h5 className="card-title fw-semibold">Student's Sign Up</h5>
              <p className="card-text">
                If You Are A Student Then Please Click On This To Sign Up To Our
                Student's Portal.
              </p>
              <button
                type="button"
                className="btn btn-success"
                data-bs-toggle="modal"
                data-bs-target="#studentModal"
              >
                Sign Up
              </button>
              <div
                className="modal fade"
                id="studentModal"
                tabIndex="-1"
                aria-labelledby="studentModal"
                aria-hidden="true"
              >
                <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-xl">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h1 className="modal-title fs-5">Student Sign Up</h1>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      ></button>
                    </div>
                    <div className="modal-body">
                      <StudentSignUpModal />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <GoToTop goto="/sign-up" />
    </main>
  );
};

export default SignUp;
