"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const DashboardItemCards = (value) => {
  const searchParams = useSearchParams();
  const cId = searchParams.get("cId");
  const data = value?.data;
  const avLink = cId ? `${data.gotoLink}?cId=${cId}` : data.gotoLink;
  //console.log(data);
  return (
    <div className="col-sm-4">
      <Link href={avLink} className="nav-link">
        <div className="card mt-3">
          <Image
            src={data.photo}
            className="card-img-top"
            alt={data.title}
            placeholder="blur"
          />
          <div className="card-body">
            <h5 className="card-title fw-semibold">{data.title}</h5>
            <p className="card-text">{data.desc}</p>
            <button className="btn btn-success">Visit</button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default DashboardItemCards;
