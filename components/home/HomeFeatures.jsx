import Image from "next/image";
import FeatureContents from "./FeatureContents";
const HomeFeatures = () => {
  return (
    <div className="row">
      {FeatureContents.map((card) => (
        <div className="col-sm-6" key={card.id}>
          <div className="card mb-3 rounded shadow-lg p-3 maincard minheightcard">
            <div className="row g-0">
              <div className="col-md-6">
                <div className="outer">
                  <div className="middle">
                    <div className="inner">
                      <Image
                        src={card.photo}
                        className="img-fluid rounded shadow-lg"
                        alt={card.title}
                        placeholder="blur"
                        // id="animateimg2"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card-body">
                  <h5 className="card-title fw-semibold">{card.title}</h5>
                  <p className="card-text lh-lg">{card.content}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HomeFeatures;
