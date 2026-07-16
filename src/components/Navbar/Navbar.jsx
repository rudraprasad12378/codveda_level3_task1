import "./Navbar.css";

function Navbar({ brand = "TechNova" }) {
  return (
    <nav
  className="navbar navbar-expand-lg navbar-dark bg-dark"
  aria-label="Main Navigation"
>
      <div className="container">

        <a className="navbar-brand fw-bold" href="#">
          {brand}
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <a className="nav-link active" href="#">
                Home
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                Components
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                Docs
              </a>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;