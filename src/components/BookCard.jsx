function BookCard({ title, author, price, cover }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={cover}
        alt={title}
        className="card-img-top"
        style={{
          height: "220px",
          objectFit: "contain",
          backgroundColor: "#f8f9fa",
        }}
      />

      <div className="card-body">
        <h5 className="text-primary">{title}</h5>

        <p className="text-success mb-1">ผู้เขียน: {author}</p>

        <p className="text-danger fw-bold">ราคา: {price} บาท</p>
      </div>
    </div>
  );
}

export default BookCard;
