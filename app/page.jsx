import Image from "next/image";
import home1 from "@/img/home1.webp";
import HomeFeatures from "@/components/home/HomeFeatures";
import Partners from "@/components/home/Partners";
import GoToTop from "@/components/GoToTop";
import DownloadApp from "@/components/DownloadApp";
import SignUpButton from "@/components/SignUpButton";
const Home = () => {
  return (
    <main className="addminheight">
      <div className="row">
        <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <Image
                  src={home1}
                  alt="home"
                  className="mainimg"
                  placeholder="blur"
                  priority
                  id="animateimg2"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <h1 className="fw-semibold">Welcome To Bridge To Genius</h1>
                <p className="lh-lg">
                  Welcome to Bridge To Genius, your gateway to a world of
                  endless learning possibilities! Embark on your educational
                  journey with us and discover a vibrant community of passionate
                  learners and dedicated educators. Whether you're a student
                  eager to expand your knowledge or a teacher seeking to inspire
                  minds, our platform offers a diverse range of courses tailored
                  to suit every interest and expertise level. From interactive
                  lessons and engaging discussions to personalized feedback and
                  support, we're here to accompany you every step of the way.
                  Join us today and let's bridge the gap between curiosity and
                  brilliance together!
                </p>
                <SignUpButton />
              </div>
            </div>
          </div>
        </div>
      </div>
      <h1 className="text-center fw-semibold" id="features">
        Our Features
      </h1>
      <HomeFeatures />
      <center>
        <DownloadApp />
      </center>
      <h1 className="text-center mt-3 fw-semibold" id="partners">
        Trusted By Leading Companies And Their Leaders
      </h1>
      <Partners />
      <center>
        <SignUpButton />
      </center>
      <GoToTop goto="/" />
    </main>
  );
};

export default Home;
