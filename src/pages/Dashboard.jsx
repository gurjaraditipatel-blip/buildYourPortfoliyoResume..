import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };
  const navigate = useNavigate();
  return (
    <div className="container py-5">
      <button className="btn btn-outline-danger" onClick={logout}>
        <i className="bi bi-box-arrow-right me-2"></i>
        Logout
      </button>
      <div className="mb-5">
        <h2 className="fw-bold">Welcome, {user.name || "User"}! 👋</h2>
        <p className="text-muted">
          Manage your professional identity with Portify.
        </p>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100">
            <h5>👤 My Profile</h5>
            <p className="text-muted">
              Add your personal and professional information.
            </p>
            <Link to="/profile" className="btn btn-primary mt-auto">
              Edit Profile
            </Link>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100">
            <h5>🎨 Portfolio</h5>
            <p className="text-muted">
              Choose a design for your personal portfolio.
            </p>
            <Link to="/templates" className="btn btn-outline-primary mt-auto">
              Explore Templates
            </Link>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100">
            <h5>📄 Resume</h5>
            <p className="text-muted">
              Create a professional resume using your details.
            </p>
            <Link
              to="/resume-templates"
              className="btn btn-outline-primary mt-auto"
            >
              Resume Templates
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-light rounded-4 p-4">
        <h4 className="fw-bold">Your Next Step</h4>
        <p className="text-muted mb-3">
          Complete your profile to start building your portfolio and resume.
        </p>
        <Link to="/profile" className="btn btn-dark">
          Complete My Profile →
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
