import Image from "next/image";
import PartnersList from "./PartnersList";
import Link from "next/link";
const Partners = () => {
  return (
    <div className="row">
      {PartnersList.map((card) => (
        <div className="col-sm-4" key={card.id}>
          <div className="card mt-3 rounded shadow-lg maincard">
            <h5 className="card-header text-warning-emphasis fw-semibold">
              {card.content}
            </h5>
            <div className="card-body">
              <Link href={card.link} className="nav-link" target="blank">
                <Image
                  src={card.photo}
                  alt={card.title}
                  className="plogo"
                  placeholder="blur"
                />{" "}
                &nbsp;<span className="fs-4">{card.title}</span>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Partners;
