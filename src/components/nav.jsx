import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar custom-navbar">
      <div className="container">
        {/* Logo */}
        <Link to="/" className="navbar-brand logo">
          Portify<span>.</span>
        </Link>

        {/* Navigation Links */}
        <div className="d-flex align-items-center gap-3 flex-wrap">
          <Link to="/" className="nav-link-custom">
            Home
          </Link>

          <a href="/#features" className="nav-link-custom">
            Features
          </a>

          <a href="/#about" className="nav-link-custom">
            About
          </a>

          {token ? (
            <>
              <button
                className="btn btn-outline-primary rounded-pill px-4"
                onClick={() => navigate("/dashboard")}
              >
                Dashboard
              </button>

              <button
                className="btn btn-outline-danger rounded-pill px-4"
                onClick={logout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="btn btn-outline-primary rounded-pill px-4"
              >
                Login
              </Link>

              <Link to="/signup" className="btn btn-primary rounded-pill px-4">
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
