import { NavLink } from "react-router-dom";

export default function Header(){
  return(
    <header className="d-flex flex-wrap align-items-center justify-content-between py-3 mb-4 border-bottom">

      <div className="col-md-3">
        <NavLink to="/" className="text-decoration-none fw-bold fs-4">
          📚 BookStore
        </NavLink>
      </div>

      <ul className="nav gap-2">

        {[
          { name: "Home", path: "/" },
          { name: "Book", path: "/book" },
          { name: "Team", path: "/team" },
          { name: "Contact", path: "/contact" },
        ].map((item, i) => (
          <li key={i}>
            <NavLink
              to={item.path}
              className={({ isActive }) => 
                isActive ? "nav-link active-link" : "nav-link"
                }
            >
              {item.name}
            </NavLink>
          </li>
        ))}

      </ul>

      <div>
        <NavLink to="/login" className="btn btn-outline-primary me-2">
          Login
        </NavLink>
        <NavLink to="/register" className="btn btn-primary">
          Register
        </NavLink>
      </div>

    </header>
  )
}