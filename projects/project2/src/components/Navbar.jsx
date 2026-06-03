function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg mx-3 mt-3 rounded-4"
      style={{
        background: "rgba(0,0,0,0.2)",
        backdropFilter: "blur(10px)",
        borderBottom: "2px solid #CC0000",
        borderLeft: "2px solid #CC0000",
        borderRight: "2px solid #000",
      }}
    >
      <div className="container-fluid">
        <a
          className="navbar-brand d-flex align-items-center gap-2"
          href="#"
          style={{ color: "#fff" }}
        >
          <img
            src="/images/logo.png"
            alt="Logo"
            width="30"
            height="24"
          />
          Navbar
        </a>

        <div className="collapse navbar-collapse show">
          <ul className="navbar-nav ms-auto gap-3">
            <li className="nav-item">
              <a className="nav-link text-white" href="#">
                Home
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link text-white" href="#">
                Features
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link text-white" href="#">
                Pricing
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;