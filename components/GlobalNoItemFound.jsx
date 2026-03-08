const GlobalNoItemFound = ({ missingItem }) => {
  return (
    <main>
      <p
        className="text-center text-danger lh-lg fw-semibold"
        style={{ cursor: "pointer" }}
      >
        It Seems Like You Don't Have Any {missingItem} Yet.
      </p>
    </main>
  );
};

export default GlobalNoItemFound;
