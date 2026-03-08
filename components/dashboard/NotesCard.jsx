import Link from "next/link";

const NotesCard = ({ data, deleteFunc }) => {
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
        <div className="card-header fw-semibold">{data?.Title}</div>
        <div className="card-body">
          <div className="card-text">
            <div className="col-10 text-truncate mb-2 fw-semibold">
              {data?.Note}
            </div>
            <i className="fw-medium">
              Created At: {data?.CreatedAt ? formatDate(data.CreatedAt) : "N/A"}
            </i>
          </div>
          <Link
            href={`/teacher/dashboard/classes/actions/note/details?nId=${data?.id}`}
            className="btn btn-success m-1"
          >
            <i className="bi bi-eye"></i>
          </Link>
          <Link
            href={`/teacher/dashboard/classes/actions/note/edit?nId=${data.id}`}
            className="btn btn-warning m-1"
          >
            <i className="bi bi-pencil-square"></i>
          </Link>
          <button
            onClick={() => deleteFunc(data.id)}
            className="btn btn-danger m-1"
          >
            <i className="bi bi-trash"></i>
          </button>
        </div>
      </div>
    </main>
  );
};

export default NotesCard;
