import Link from "next/link";

const ResourcesCard = ({ data, deleteFunc }) => {
  // console.log("Data:", data);
  const formatDate = (timestamp) => {
    const date = new Date(
      timestamp.seconds * 1000 + timestamp.nanoseconds / 1000000
    );
    return date.toLocaleString();
  };

  return (
    <main>
      <div className="card text-bg-light mb-3">
        <div className="card-header fw-semibold">{data?.FileId}</div>
        <div className="card-body">
          <div className="card-text">
            <div className="col-12 text-truncate mb-2 fw-semibold">
              {/* <iframe src={`${data?.ResourceLink}`} className="w-100"></iframe> */}
              <p>File Name: {data?.FileName}</p>
              <p>File Size: {data?.FileSize} bytes.</p>
              <i>
                Uploaded At:{" "}
                {data?.UploadedAt ? formatDate(data.UploadedAt) : "N/A"}
              </i>
            </div>
          </div>
          <Link
            href={`${data?.ResourceLink}`}
            target="_blank"
            className="btn btn-success m-1"
          >
            <i className="bi bi-eye"></i>
          </Link>
          {/* <Link
            href={`/teacher/dashboard/classes/actions/note/edit?nId=${data.id}`}
            className="btn btn-warning m-1"
          >
            <i className="bi bi-pencil-square"></i>
          </Link> */}
          {/* <button
            onClick={() => deleteFunc(data.id)}
            className="btn btn-danger m-1"
          >
            <i className="bi bi-trash"></i>
          </button> */}
        </div>
      </div>
    </main>
  );
};

export default ResourcesCard;
