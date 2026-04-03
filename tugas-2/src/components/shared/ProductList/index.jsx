import { Link } from "react-router-dom";

export default function ProductList(){
  return(
<>
  <section id="books" className="text-center mb-5">
    <h2 className="fw-bold">Best Seller Books</h2>
    <p className="text-muted">
      Koleksi buku populer karya penulis Indonesia
    </p>
  </section>

  <div className="row g-4">
    {[
      "Filosofi Teras",
      "Laut Bercerita",
      "Bumi",
      "Negeri 5 Menara",
      "Perahu Kertas",
      "Dilan 1990"
    ].map((book, i) => (
      <div className="col-md-4" key={i}>
        <div className="card shadow-sm h-100 border-0">

          <img 
            src={`https://picsum.photos/seed/book${i}/300/200`} 
            className="card-img-top" 
            alt={book} 
            />

          <div className="card-body text-center">
            <h5 className="fw-semibold">{book}</h5>
            <p className="text-muted">
              Buku populer karya penulis Indonesia yang wajib kamu baca.
            </p>

            <Link 
              to="/book" 
              className="btn btn-sm btn-outline-primary"
            >
              View
            </Link>

          </div>

        </div>
      </div>
    ))}
  </div>
</>
  )
}