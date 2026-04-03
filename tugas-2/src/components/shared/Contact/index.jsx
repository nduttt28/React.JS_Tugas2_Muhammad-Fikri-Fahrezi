import Header from "../Header";

export default function Contact(){
  return(
    <>
    <Header />
    <section className="mt-5">
      
      <div className="text-center mb-5">
        <h2 className="fw-bold">Contact Us</h2>
        <p className="text-muted">Hubungi kami melalui informasi berikut</p>
      </div>

      <div className="row text-center g-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100 contact-card">
            <i className="fa-solid fa-location-dot fa-2x mb-3 text-primary"></i>
            <h5 className="fw-semibold">Alamat</h5>
            <p className="text-muted">Bekasi, Indonesia</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100 contact-card">
            <i className="fa-solid fa-envelope fa-2x mb-3 text-primary"></i>
            <h5 className="fw-semibold">Email</h5>
            <p className="text-muted">storebook@email.com</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100 contact-card">
            <i className="fa-solid fa-phone fa-2x mb-3 text-primary"></i>
            <h5 className="fw-semibold">Telepon</h5>
            <p className="text-muted">+62 89722-1738273</p>
          </div>
        </div>

      </div>
    </section>
    </>
  )
}