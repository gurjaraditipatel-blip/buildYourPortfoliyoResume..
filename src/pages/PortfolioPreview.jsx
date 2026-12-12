import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;
function PortfolioPreview() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem("token");

      try {
        const response = await fetch(`${API_URL}/api/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to load profile");
        }

        const data = await response.json();
        setProfile(data);
      } catch (error) {
        console.error("Profile loading error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [navigate]);

  if (loading) {
    return <h3 className="text-center mt-5">Loading portfolio...</h3>;
  }

  if (!profile || !profile.userId) {
    return (
      <div className="container text-center py-5">
        <h3>Complete your profile first!</h3>
        <button
          className="btn btn-dark mt-3"
          onClick={() => navigate("/profile")}
        >
          Edit Profile
        </button>
      </div>
    );
  }

  const user = profile.userId;
  const template = profile.selectedPortfolioTemplate || "minimal";

  return (
    <>
      {template === "minimal" && (
        <MinimalPortfolio profile={profile} user={user} />
      )}

      {template === "creative" && (
        <CreativePortfolio profile={profile} user={user} />
      )}

      {template === "developer" && (
        <DeveloperPortfolio profile={profile} user={user} />
      )}

      <div className="portfolio-actions">
        <button className="btn btn-dark" onClick={() => navigate("/profile")}>
          Edit Profile
        </button>
        <button
          className="btn btn-outline-dark"
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </button>
      </div>
    </>
  );
}

/* TEMPLATE 1: MINIMAL PROFESSIONAL */

function MinimalPortfolio({ profile, user }) {
  return (
    <div className="portfolio-minimal">
      <nav className="minimal-nav">
        <strong>
          {user.name}
          <span>.</span>
        </strong>
        <div>
          <a href="#minimal-about">About</a>
          <a href="#minimal-work">Projects</a>
          <a href="#minimal-education">Education</a>
          <a href="#minimal-contact">Contact</a>
        </div>
      </nav>

      <section className="minimal-hero">
        <div className="minimal-hero-content">
          <span className="minimal-label">PERSONAL PORTFOLIO</span>
          <h1>
            Hello, I'm <span>{user.name}.</span>
          </h1>
          <h3>{profile.headline || "Aspiring Professional"}</h3>
          <p>
            {profile.about ||
              "Welcome to my portfolio. Explore my work, skills and experience."}
          </p>
          <a href="#minimal-work" className="minimal-button">
            Explore My Work ↗
          </a>
        </div>

        <div className="minimal-hero-art">
          <div className="minimal-art-circle">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <span className="minimal-art-caption">GET TO KNOW ME</span>
        </div>
      </section>

      <section className="minimal-info" id="minimal-about">
        <div>
          <span className="minimal-label">01 / ABOUT ME</span>
          <h2>A little about who I am.</h2>
        </div>
        <div>
          <p>{profile.about || "My professional journey starts here."}</p>
          <h4>{profile.headline}</h4>
        </div>
      </section>

      <section className="minimal-work" id="minimal-work">
        <div className="minimal-section-heading">
          <div>
            <span className="minimal-label">02 / SELECTED WORK</span>
            <h2>Featured Projects</h2>
          </div>
          <span>MY CREATIONS ↘</span>
        </div>

        <div className="minimal-projects">
          {(profile.projects || []).length > 0 ? (
            profile.projects.map((project, i) => (
              <article className="minimal-project" key={i}>
                <span className="minimal-project-number">0{i + 1}</span>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="minimal-tech">
                    {(project.technologies || []).map((tech, j) => (
                      <span key={j}>{tech}</span>
                    ))}
                  </div>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer">
                      View Project ↗
                    </a>
                  )}
                </div>
              </article>
            ))
          ) : (
            <p>No projects added yet.</p>
          )}
        </div>
      </section>

      <section className="minimal-bottom" id="minimal-education">
        <div>
          <span className="minimal-label">03 / EDUCATION</span>
          <h2>My Education</h2>
          {(profile.education || []).map((item, i) => (
            <div className="minimal-education-item" key={i}>
              <h4>{item.degree}</h4>
              <p>
                {item.college} · {item.year}
              </p>
            </div>
          ))}
        </div>

        <div className="minimal-skills">
          <span className="minimal-label">04 / EXPERTISE</span>
          <h2>Skills & Tools</h2>
          <div className="minimal-tech">
            {(profile.skills || []).map((skill, i) => (
              <span key={i}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <PortfolioContact profile={profile} user={user} theme="minimal" />
    </div>
  );
}

/* TEMPLATE 2: CREATIVE MODERN */

function CreativePortfolio({ profile, user }) {
  return (
    <div className="portfolio-creative">
      <nav className="creative-nav">
        <strong>
          PORTFOLIO<span>®</span>
        </strong>
        <span>CREATIVE SPACE — {new Date().getFullYear()}</span>
        <a href="#creative-contact">LET'S CONNECT ↗</a>
      </nav>

      <section className="creative-hero">
        <div className="creative-hero-left">
          <span className="creative-kicker">HELLO THERE! I'M</span>
          <h1>
            {user.name}
            <span>.</span>
          </h1>
          <div className="creative-role">
            {profile.headline || "Creative Professional"}
          </div>
          <p>
            {profile.about ||
              "I believe in turning ideas into meaningful experiences."}
          </p>
          <a href="#creative-work" className="creative-button">
            DISCOVER MY WORK <span>↘</span>
          </a>
        </div>

        <div className="creative-hero-right">
          <div className="creative-shape">
            <span>{user.name?.charAt(0).toUpperCase()}</span>
          </div>
          <div className="creative-sticker">
            IDEAS
            <br />
            INTO
            <br />
            IMPACT ✳
          </div>
          <span className="creative-side-text">DESIGN · CREATE · BUILD</span>
        </div>
      </section>

      <div className="creative-marquee">
        <span>MY WORK ✳ MY JOURNEY ✳ MY IDEAS ✳ MY WORK ✳</span>
      </div>

      <section className="creative-about" id="creative-about">
        <div className="creative-about-title">
          <span>01 — THE INTRODUCTION</span>
          <h2>
            More than
            <br />
            just a resume.
          </h2>
        </div>
        <div className="creative-about-text">
          <p>{profile.about || "A little introduction about me."}</p>
          <div className="creative-skills">
            {(profile.skills || []).map((skill, i) => (
              <span key={i}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="creative-work" id="creative-work">
        <div className="creative-heading">
          <span>02 — THINGS I'VE BUILT</span>
          <h2>
            Selected Works<span>.</span>
          </h2>
        </div>

        <div className="creative-project-grid">
          {(profile.projects || []).length > 0 ? (
            profile.projects.map((project, i) => (
              <article
                className={`creative-project creative-project-${i % 3}`}
                key={i}
              >
                <div className="creative-project-top">
                  <span>PROJECT / 0{i + 1}</span>
                  <span>↗</span>
                </div>
                <div className="creative-project-symbol">
                  {["✳", "◈", "✦"][i % 3]}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="creative-project-tech">
                  {(project.technologies || []).map((tech, j) => (
                    <span key={j}>{tech}</span>
                  ))}
                </div>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer">
                    VIEW PROJECT ↗
                  </a>
                )}
              </article>
            ))
          ) : (
            <p>No projects added yet.</p>
          )}
        </div>
      </section>

      <section className="creative-education">
        <span>03 — THE LEARNING JOURNEY</span>
        <h2>Education & Growth</h2>
        {(profile.education || []).map((item, i) => (
          <div className="creative-education-row" key={i}>
            <strong>0{i + 1}</strong>
            <div>
              <h3>{item.degree}</h3>
              <p>{item.college}</p>
            </div>
            <span>{item.year}</span>
          </div>
        ))}
      </section>

      <PortfolioContact profile={profile} user={user} theme="creative" />
    </div>
  );
}

/* TEMPLATE 3: DEVELOPER DARK */

function DeveloperPortfolio({ profile, user }) {
  return (
    <div className="portfolio-developer">
      <aside className="developer-sidebar">
        <div className="developer-avatar">
          {user.name?.charAt(0).toUpperCase()}
        </div>
        <h2>{user.name}</h2>
        <p>{profile.headline || "Developer & Learner"}</p>

        <div className="developer-divider" />

        <span className="developer-label">NAVIGATION</span>
        <a href="#developer-about">⌂ &nbsp; Overview</a>
        <a href="#developer-skills">⌘ &nbsp; Skills</a>
        <a href="#developer-projects">▣ &nbsp; Projects</a>
        <a href="#developer-education">▤ &nbsp; Education</a>
        <a href="#developer-contact">✉ &nbsp; Contact</a>

        <div className="developer-sidebar-contact">
          <span className="developer-label">GET IN TOUCH</span>
          <p>{user.email}</p>
          <p>{profile.phone || "Phone not added"}</p>
        </div>
      </aside>

      <main className="developer-main">
        <div className="developer-topbar">
          <span>PORTFOLIO / OVERVIEW</span>
          <span className="developer-status">
            ● AVAILABLE FOR OPPORTUNITIES
          </span>
        </div>

        <section className="developer-hero" id="developer-about">
          <span className="developer-label">HELLO, WORLD! 👋</span>
          <h1>
            I'm <span>{user.name}</span>
          </h1>
          <h2>{profile.headline || "Building digital experiences."}</h2>
          <p>
            {profile.about ||
              "Welcome to my developer portfolio. Explore my skills and projects."}
          </p>
          <a href="#developer-projects" className="developer-button">
            Explore Projects <span>→</span>
          </a>
        </section>

        <section className="developer-section" id="developer-skills">
          <div className="developer-section-title">
            <span>01</span>
            <h2>Technical Skills</h2>
          </div>
          <div className="developer-skill-grid">
            {(profile.skills || []).map((skill, i) => (
              <div className="developer-skill" key={i}>
                <span>⌘</span> {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="developer-section" id="developer-projects">
          <div className="developer-section-title">
            <span>02</span>
            <h2>Featured Projects</h2>
          </div>
          <div className="developer-project-grid">
            {(profile.projects || []).length > 0 ? (
              profile.projects.map((project, i) => (
                <article className="developer-project" key={i}>
                  <div className="developer-project-head">
                    <span>▣</span>
                    <span>PROJECT_0{i + 1}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="developer-project-tech">
                    {(project.technologies || []).map((tech, j) => (
                      <span key={j}>{tech}</span>
                    ))}
                  </div>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer">
                      View Repository / Project ↗
                    </a>
                  )}
                </article>
              ))
            ) : (
              <p>No projects added yet.</p>
            )}
          </div>
        </section>

        <section className="developer-section" id="developer-education">
          <div className="developer-section-title">
            <span>03</span>
            <h2>Education</h2>
          </div>
          {(profile.education || []).map((item, i) => (
            <div className="developer-education-row" key={i}>
              <span>▸</span>
              <div>
                <h3>{item.degree}</h3>
                <p>{item.college}</p>
              </div>
              <strong>{item.year}</strong>
            </div>
          ))}
        </section>

        <section className="developer-contact" id="developer-contact">
          <span className="developer-label">HAVE A PROJECT IN MIND?</span>
          <h2>Let's build something great.</h2>
          <a href={`mailto:${user.email}`}>Contact Me ↗</a>
        </section>

        <footer className="developer-footer">
          © {new Date().getFullYear()} {user.name} · Built with passion.
        </footer>
      </main>
    </div>
  );
}

/* SHARED CONTACT SECTION */

function PortfolioContact({ profile, user, theme }) {
  return (
    <footer
      className={`portfolio-contact portfolio-contact-${theme}`}
      id={`${theme === "minimal" ? "minimal" : "creative"}-contact`}
    >
      <span>LET'S CONNECT</span>
      <h2>Have something in mind?</h2>
      <a href={`mailto:${user.email}`}>{user.email} ↗</a>
      {profile.phone && <p>{profile.phone}</p>}
      <small>
        © {new Date().getFullYear()} {user.name}. All rights reserved.
      </small>
    </footer>
  );
}

export default PortfolioPreview;
