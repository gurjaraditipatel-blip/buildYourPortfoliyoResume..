import { Link, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const openMyPortfolio = () => {
    const token = localStorage.getItem("token");

    if (token) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <span className="hero-tag">✦ Build Your Digital Identity</span>

              <h1 className="hero-title">
                Create Your Own
                <span> Professional Portfolio</span>
              </h1>

              <p className="hero-text">
                Showcase your skills, projects and achievements with a beautiful
                portfolio. Build your online identity and make your resume stand
                out.
              </p>

              <div className="d-flex gap-3 flex-wrap">
                <a href="#features" className="btn btn-primary hero-btn">
                  Explore Features →
                </a>

                <a href="#about" className="btn btn-light hero-btn">
                  Learn More
                </a>
              </div>
            </div>

            {/* Portfolio Preview */}
            <div className="col-lg-6 mt-5 mt-lg-0">
              <div
                className="preview-link"
                onClick={openMyPortfolio}
                role="button"
                style={{ cursor: "pointer" }}
              >
                <div className="preview-card">
                  <div className="preview-top">
                    <span>My Portfolio</span>
                    <span className="preview-dot">●</span>
                  </div>

                  <div className="profile-circle">P</div>

                  <h3>Your Name</h3>
                  <p className="preview-role">Web Developer</p>

                  <div className="preview-line"></div>

                  <div className="preview-skills">
                    <span>HTML</span>
                    <span>CSS</span>
                    <span>JavaScript</span>
                    <span>React</span>
                  </div>

                  <div className="preview-project">
                    <strong>My Projects</strong>
                    <p>Creative work. Skills. Achievements.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="section-heading">
            <span>WHAT WE OFFER</span>
            <h2>Everything You Need in One Place</h2>
            <p>Create, customize and share your professional identity.</p>
          </div>

          <div className="row g-4">
            {/* Personal Portfolio */}
            <div className="col-md-4">
              <div
                className="feature-link"
                onClick={openMyPortfolio}
                role="button"
                style={{ cursor: "pointer" }}
              >
                <div className="feature-card">
                  <div className="feature-icon">👤</div>
                  <h4>Personal Portfolio</h4>
                  <p>Create your own website and showcase your personality.</p>
                  <span className="text-primary fw-semibold">
                    Explore Templates →
                  </span>
                </div>
              </div>
            </div>

            {/* Resume Builder */}
            <div className="col-md-4">
              <div
                className="feature-link"
                onClick={openMyPortfolio}
                role="button"
                style={{ cursor: "pointer" }}
              >
                <div className="feature-card">
                  <div className="feature-icon">📄</div>
                  <h4>Resume Builder</h4>
                  <p>Build a professional resume and download it as PDF.</p>
                  <span className="text-primary fw-semibold">
                    Explore Templates →
                  </span>
                </div>
              </div>
            </div>

            {/* Showcase Projects */}
            <div className="col-md-4">
              <div className="feature-card">
                <div className="feature-icon">🚀</div>
                <h4>Showcase Projects</h4>
                <p>Display your skills, projects and achievements online.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="container text-center">
          <h2>Your Journey, Your Portfolio.</h2>
          <p>
            Portify helps you present your skills and achievements in one
            professional place.
          </p>
        </div>
      </section>
    </>
  );
}

export default Home;
