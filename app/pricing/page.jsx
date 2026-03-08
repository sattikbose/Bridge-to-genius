import Image from "next/image";
import pricing from "@/img/pricing.webp";
export const metadata = {
  title: "Pricing | Bridge To Genius",
  description: "Pricing Plans Of Bridge To Genius",
};

const Pricing = () => {
  return (
    <main className="addminheight">
      <div className="row">
        <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <Image
                  src={pricing}
                  alt="pricing"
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
                <h1 className="fw-semibold">Our Pricing Plans</h1>
                <p className="lh-lg">Yet To Be Decided.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Pricing;
