import Link from "next/link";

const GoToTop = ({ goto }) => {
  return (
    <Link className="topbtn fixed-bottom rounded" href={goto}>
      <i className="bi bi-arrow-up-square-fill fs-1 fw-bold"></i>
    </Link>
  );
};

export default GoToTop;
