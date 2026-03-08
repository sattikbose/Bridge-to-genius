import Image from "next/image";
import home1 from "@/img/home1.webp";
import mission from "@/img/mission.webp";
import vision from "@/img/vision.webp";
import future from "@/img/future.webp";
import join from "@/img/join.webp";
import audience from "@/img/audience.webp";
import GoToTop from "@/components/GoToTop";
import SignUpButton from "@/components/SignUpButton";
import DownloadApp from "@/components/DownloadApp";

export const metadata = {
  title: "About | Bridge To Genius",
  description: "About Bridge To Genius",
};

const About = () => {
  return (
    <main className="addminheight">
      {/* About Bridge To Genius */}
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
                <h1 className="fw-semibold">About Bridge To Genius</h1>
                <p className="lh-lg">
                  At Bridge To Genius, we believe in the transformative power of
                  education to bridge the vast expanse between curiosity and
                  knowledge. Founded with the vision to democratize learning,
                  our platform is more than just an educational tool—it's a
                  community where learners and educators converge to share,
                  inspire, and grow. With a steadfast commitment to
                  accessibility, quality, and innovation, we're dedicated to
                  unlocking the limitless potential of every learner, empowering
                  them to reach new heights of personal and professional
                  achievement.
                </p>
                <SignUpButton />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Our Mission */}
      <div className="row">
        <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <h1 className="fw-semibold">Our Mission</h1>
                <ul className="lh-lg">
                  <li>
                    Our mission is to make high-quality education accessible to
                    everyone, everywhere.
                  </li>
                  <li>
                    In a world where knowledge is power, we strive to provide
                    learners of all ages and backgrounds with the tools they
                    need to succeed in their personal and academic endeavors.
                  </li>
                  <li>
                    By leveraging cutting-edge technology and pedagogical
                    innovation, we aim to create a learning environment that is
                    engaging, flexible, and tailored to the needs of our diverse
                    community.
                  </li>
                </ul>
                <DownloadApp />
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <Image
                  src={mission}
                  alt="mission"
                  className="imgfix"
                  placeholder="blur"
                  priority
                  id="animateimg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Our Vision */}
      <div className="row">
        <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <Image
                  src={vision}
                  alt="vision"
                  className="imgfix"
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
                <h1 className="fw-semibold">Our Vision</h1>
                <ul className="lh-lg">
                  <li>
                    We envision a world where every individual has the
                    opportunity to pursue their educational aspirations without
                    barriers.
                  </li>
                  <li>
                    A world where learning is not confined to classrooms but
                    flourishes in the digital realm, transcending geographical
                    and socio-economic boundaries.
                  </li>
                  <li>
                    Our vision is to be at the forefront of this educational
                    revolution, fostering a global community of lifelong
                    learners who are equipped to navigate the challenges of the
                    21st century.
                  </li>
                </ul>
                <SignUpButton />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Our Target Audience */}
      <div className="row">
        <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <h1 className="fw-semibold">Our Target Audience</h1>
                <p className="lh-lg">
                  Bridge To Genius is designed for the curious, the ambitious,
                  and the driven. Our platform serves a wide array of users,
                  from students seeking to supplement their formal education, to
                  professionals looking to advance their careers, to enthusiasts
                  eager to explore new realms of knowledge. We are committed to
                  supporting every learner on their unique educational journey,
                  offering resources that cater to a multitude of interests and
                  proficiency levels.
                </p>
                <DownloadApp />
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <Image
                  src={audience}
                  alt="audience"
                  className="imgfix"
                  placeholder="blur"
                  priority
                  id="animateimg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Our Core Values */}
      <div className="row">
        <h1 className="text-center mt-3 fw-semibold">Our Core Values</h1>
        {/* Accessibility */}
        <div className="col-sm-3">
          <div className="card shadow-lg rounded text-bg-info mb-3">
            <div className="card-header fw-semibold">Accessibility</div>
            <div className="card-body">
              <p className="card-text">
                We believe that everyone deserves access to quality education,
                and we work tirelessly to break down the barriers that prevent
                people from learning.
              </p>
            </div>
          </div>
        </div>
        {/* Community */}
        <div className="col-sm-3">
          <div className="card shadow-lg rounded text-bg-danger mb-3">
            <div className="card-header fw-semibold">Community</div>
            <div className="card-body">
              <p className="card-text">
                We foster a supportive and inclusive environment, encouraging
                collaboration and connection among users from diverse
                backgrounds.
              </p>
            </div>
          </div>
        </div>
        {/* Innovation */}
        <div className="col-sm-3">
          <div className="card shadow-lg rounded text-bg-warning mb-3">
            <div className="card-header fw-semibold">Innovation</div>
            <div className="card-body">
              <p className="card-text">
                We are committed to staying at the cutting edge of educational
                technology, constantly evolving our platform to enhance the
                learning experience.
              </p>
            </div>
          </div>
        </div>
        {/* Excellence */}
        <div className="col-sm-3">
          <div className="card shadow-lg rounded text-bg-success mb-3">
            <div className="card-header fw-semibold">Excellence</div>
            <div className="card-body">
              <p className="card-text">
                We are dedicated to delivering exceptional content and user
                experience, with a focus on continuous improvement and user
                satisfaction.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Our Future Goals */}
      <div className="row">
        <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <Image
                  src={future}
                  alt="future"
                  className="imgfix"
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
                <h1 className="fw-semibold">Our Future Goals</h1>
                <p className="lh-lg">
                  As we look to the future, Bridge To Genius is poised for
                  growth. We aim to expand our course offerings, incorporating
                  more subjects and languages to serve a broader global
                  audience. We are also exploring new technologies, like AI and
                  VR, to create more immersive and interactive learning
                  experiences. Above all, our goal is to cultivate a vibrant
                  community of learners and educators who are passionate about
                  sharing knowledge and advancing the collective wisdom of
                  humanity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Join Us on This Journey */}
      <div className="row">
        <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <h1 className="fw-semibold">Join Us On This Journey</h1>
                <p className="lh-lg">
                  We invite you to be a part of our mission to transform lives
                  through education. Whether you're a student, a teacher, or a
                  lifelong learner, there's a place for you at Bridge To Genius.
                  Together, let's bridge the gap between curiosity and
                  brilliance, creating a brighter future for all.
                </p>
                <SignUpButton />
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <Image
                  src={join}
                  alt="join"
                  className="imgfix"
                  placeholder="blur"
                  priority
                  id="animateimg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <GoToTop goto="/about" />
    </main>
  );
};

export default About;
