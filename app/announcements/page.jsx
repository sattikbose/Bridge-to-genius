import Image from "next/image";
import announcementmain from "@/img/announcementmain.webp";
export const metadata = {
  title: "Announcements | Bridge To Genius",
  description: "Announcements Of Bridge To Genius",
};

const Announcements = () => {
  return (
    <main className="addminheight">
      <div className="row">
      <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <Image
                  src={announcementmain}
                  alt="announcementmain"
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
                <h1 className="fw-semibold">Latest Updates</h1>
                <p className="lh-lg">
                  We Will Soon Launch Our Product For Beta Testing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Announcements;
