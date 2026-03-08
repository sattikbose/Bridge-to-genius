import Link from "next/link";

const SignUpButton = () => {
  return (
    <Link href="/sign-up" className="btn btn-info fw-semibold m-2">
      <i className="bi bi-chevron-double-right"></i> Start Learning Now
    </Link>
  );
};

export default SignUpButton;
