import Link from "next/link";

const ClassesCard = ({ data }) => {
  // console.log("Data:", data);
  const formatDate = (timestamp) => {
    const date = new Date(
      timestamp.seconds * 1000 + timestamp.nanoseconds / 1000000
    );
    return date.toLocaleString();
  };
  return (
    <main>
      <Link
        className="nav-link"
        href={`/student/dashboard/classes/actions?cId=${data?.id}`}
      >
        <div className="card text-bg-light mb-3">
          <div className="card-header fw-semibold">
            Room: {data?.ClassroomNo}
          </div>
          <div className="card-body">
            <h5 className="card-title fw-semibold">Subject: {data?.Subject}</h5>
            <h5 className="card-title fw-semibold">
              {" "}
              Section: {data?.Section}
            </h5>
            <p className="card-text">
              <i>
                Joined At: {data?.JoinedAt ? formatDate(data.JoinedAt) : "N/A"}
              </i>
            </p>
          </div>
        </div>
      </Link>
    </main>
  );
};

export default ClassesCard;
