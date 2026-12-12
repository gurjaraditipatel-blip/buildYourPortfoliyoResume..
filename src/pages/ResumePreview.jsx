import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;
function ResumePreview() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      const token = localStorage.getItem("token");

      try {
        const response = await fetch(`${API_URL}/api/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }

        setProfile(await response.json());
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [navigate]);

  if (loading) return <h3 className="text-center mt-5">Loading...</h3>;

  if (!profile?.userId) {
    return (
      <div className="text-center py-5">
        <h3>Please complete your profile first.</h3>
        <button className="btn btn-dark" onClick={() => navigate("/profile")}>
          Edit Profile
        </button>
      </div>
    );
  }

  const user = profile.userId;
  const template = profile.selectedResumeTemplate || "classic";

  return (
    <div className="resume-page">
      <div className="resume-actions text-center py-4">
        <button className="btn btn-dark" onClick={() => window.print()}>
          Download PDF
        </button>
        <button
          className="btn btn-outline-dark ms-2"
          onClick={() => navigate("/profile")}
        >
          Edit Details
        </button>
        <button
          className="btn btn-outline-dark ms-2"
          onClick={() => navigate("/resume-templates")}
        >
          Change Design
        </button>
      </div>

      <article className={`resume-paper ${template}`}>
        <header className="resume-header">
          <h1>{user.name}</h1>
          <p>{profile.headline}</p>
          <div>
            {user.email} &nbsp; | &nbsp; {profile.phone}
          </div>
        </header>

        {template === "modern" ? (
          <div className="resume-modern-layout">
            <aside>
              <ResumeSection title="Skills">
                {(profile.skills || []).map((skill, i) => (
                  <p key={i}>{skill}</p>
                ))}
              </ResumeSection>

              <ResumeSection title="Education">
                {(profile.education || []).map((item, i) => (
                  <div key={i}>
                    <strong>{item.degree}</strong>
                    <p>{item.college}</p>
                    <p>{item.year}</p>
                  </div>
                ))}
              </ResumeSection>
            </aside>

            <main>
              <ResumeAbout profile={profile} />
              <ResumeProjects projects={profile.projects} />
              <ResumeExperience experience={profile.experience} />
            </main>
          </div>
        ) : (
          <div className={template === "elegant" ? "resume-elegant-body" : ""}>
            <ResumeAbout profile={profile} />
            <ResumeSection title="Skills">
              {(profile.skills || []).join("  •  ")}
            </ResumeSection>
            <ResumeSection title="Education">
              {(profile.education || []).map((item, i) => (
                <div key={i}>
                  <strong>{item.degree}</strong>
                  <p>
                    {item.college} · {item.year}
                  </p>
                </div>
              ))}
            </ResumeSection>
            <ResumeProjects projects={profile.projects} />
            <ResumeExperience experience={profile.experience} />
          </div>
        )}
      </article>
    </div>
  );
}

function ResumeSection({ title, children }) {
  return (
    <section className="resume-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function ResumeAbout({ profile }) {
  return (
    <ResumeSection title="Professional Summary">
      <p>{profile.about}</p>
    </ResumeSection>
  );
}

function ResumeProjects({ projects = [] }) {
  return (
    <ResumeSection title="Projects">
      {projects.map((project, i) => (
        <div key={i} className="resume-item">
          <strong>{project.title}</strong>
          <p>{project.description}</p>
          <p>{(project.technologies || []).join(", ")}</p>
          {project.link && <p>{project.link}</p>}
        </div>
      ))}
    </ResumeSection>
  );
}

function ResumeExperience({ experience = [] }) {
  return (
    <ResumeSection title="Experience">
      {experience.length === 0 ? (
        <p>No experience added.</p>
      ) : (
        experience.map((item, i) => (
          <div key={i} className="resume-item">
            <strong>
              {item.role} – {item.company}
            </strong>
            <p>{item.duration}</p>
            <p>{item.description}</p>
          </div>
        ))
      )}
    </ResumeSection>
  );
}

export default ResumePreview;
