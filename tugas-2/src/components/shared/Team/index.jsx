import Header from "../Header";

export default function Team(){
  return(
    <>
    <Header />
    <section id="team" className="text-center mt-5">
      <h2 className="fw-bold">Our Team</h2>
      <p className="text-muted">Tim kreatif di balik BookStore</p>

      <div className="row mt-4 g-4">
        {["Fikri", "Valentino", "Hafiz"].map((name, i) => (
          <div className="col-md-4" key={i}>
            <div className="card border-0 shadow-sm p-4 h-100">
              <img
                src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${name}`}
                className="rounded-circle mx-auto mb-3"
                alt={name}
                style={{ width: "120px", height: "120px" }}
              />
              <h5 className="fw-semibold">{name}</h5>
              <p className="text-muted mb-2">Web Developer</p>
              <div>
                <i className="fa-brands fa-instagram me-2"></i>
                <i className="fa-brands fa-linkedin me-2"></i>
                <i className="fa-brands fa-github"></i>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
    </>
  )
}