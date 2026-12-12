import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;
const emptyEducation = {
  degree: "",
  college: "",
  year: "",
};

const emptyProject = {
  title: "",
  description: "",
  technologies: "",
  link: "",
};

function Profile() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    phone: "",
    headline: "",
    about: "",
    education: [{ ...emptyEducation }],
    skills: "",
    projects: [{ ...emptyProject }],
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Load existing profile
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const loadProfile = async () => {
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
          throw new Error("Could not load profile");
        }

        const data = await response.json();

        if (data && data.userId) {
          setFormData({
            phone: data.phone || "",
            headline: data.headline || "",
            about: data.about || "",
            education: data.education?.length
              ? data.education
              : [{ ...emptyEducation }],
            skills: data.skills?.join(", ") || "",
            projects: data.projects?.length
              ? data.projects.map((project) => ({
                  ...project,
                  technologies: project.technologies?.join(", ") || "",
                }))
              : [{ ...emptyProject }],
          });
        }
      } catch (error) {
        setMessage(error.message);
      }
    };

    loadProfile();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEducationChange = (index, e) => {
    const updated = [...formData.education];
    updated[index][e.target.name] = e.target.value;

    setFormData({ ...formData, education: updated });
  };

  const handleProjectChange = (index, e) => {
    const updated = [...formData.projects];
    updated[index][e.target.name] = e.target.value;

    setFormData({ ...formData, projects: updated });
  };

  const addEducation = () => {
    setFormData({
      ...formData,
      education: [...formData.education, { ...emptyEducation }],
    });
  };

  const addProject = () => {
    setFormData({
      ...formData,
      projects: [...formData.projects, { ...emptyProject }],
    });
  };

  const removeEducation = (index) => {
    setFormData({
      ...formData,
      education: formData.education.filter((_, i) => i !== index),
    });
  };

  const removeProject = (index) => {
    setFormData({
      ...formData,
      projects: formData.projects.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const token = localStorage.getItem("token");

    const profileData = {
      ...formData,
      skills: formData.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),

      projects: formData.projects.map((project) => ({
        ...project,
        technologies: project.technologies
          .split(",")
          .map((tech) => tech.trim())
          .filter(Boolean),
      })),
    };

    try {
      const response = await fetch(`${API_URL}/api/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profileData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile could not be saved");
      }

      setMessage("Profile saved successfully!");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h2 className="fw-bold">Build Your Profile</h2>
        <p className="text-muted">
          Add your details to create your professional identity.
        </p>
      </div>

      {message && <div className="alert alert-info">{message}</div>}

      <form onSubmit={handleSubmit}>
        {/* Personal Details */}
        <div className="card border-0 shadow-sm p-4 mb-4">
          <h4 className="fw-bold mb-3">01. Personal Details</h4>

          <div className="mb-3">
            <label className="form-label">Professional Headline</label>
            <input
              className="form-control"
              name="headline"
              value={formData.headline}
              onChange={handleChange}
              placeholder="e.g. Frontend Developer | Student"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input
              className="form-control"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </div>

          <div>
            <label className="form-label">About Me</label>
            <textarea
              className="form-control"
              name="about"
              rows="4"
              value={formData.about}
              onChange={handleChange}
              placeholder="Write a short introduction..."
            />
          </div>
        </div>

        {/* Education */}
        <div className="card border-0 shadow-sm p-4 mb-4">
          <h4 className="fw-bold mb-3">02. Education</h4>

          {formData.education.map((item, index) => (
            <div key={index} className="border rounded-3 p-3 mb-3">
              <h6 className="fw-semibold">Education {index + 1}</h6>

              <div className="row g-3">
                <div className="col-md-5">
                  <input
                    className="form-control"
                    name="degree"
                    placeholder="Degree / Course"
                    value={item.degree}
                    onChange={(e) => handleEducationChange(index, e)}
                  />
                </div>

                <div className="col-md-5">
                  <input
                    className="form-control"
                    name="college"
                    placeholder="College / University"
                    value={item.college}
                    onChange={(e) => handleEducationChange(index, e)}
                  />
                </div>

                <div className="col-md-2">
                  <input
                    className="form-control"
                    name="year"
                    placeholder="Year"
                    value={item.year}
                    onChange={(e) => handleEducationChange(index, e)}
                  />
                </div>
              </div>

              {formData.education.length > 1 && (
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger mt-2"
                  onClick={() => removeEducation(index)}
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            className="btn btn-outline-primary align-self-start"
            onClick={addEducation}
          >
            + Add Education
          </button>
        </div>

        {/* Skills */}
        <div className="card border-0 shadow-sm p-4 mb-4">
          <h4 className="fw-bold mb-3">03. Skills</h4>

          <label className="form-label">Enter skills separated by commas</label>

          <input
            className="form-control"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="HTML, CSS, JavaScript, React, Node.js"
          />
        </div>

        {/* Projects */}
        <div className="card border-0 shadow-sm p-4 mb-4">
          <h4 className="fw-bold mb-3">04. Projects</h4>

          {formData.projects.map((item, index) => (
            <div key={index} className="border rounded-3 p-3 mb-3">
              <h6 className="fw-semibold">Project {index + 1}</h6>

              <div className="mb-3">
                <input
                  className="form-control"
                  name="title"
                  placeholder="Project Name"
                  value={item.title}
                  onChange={(e) => handleProjectChange(index, e)}
                />
              </div>

              <div className="mb-3">
                <textarea
                  className="form-control"
                  name="description"
                  rows="3"
                  placeholder="Project Description"
                  value={item.description}
                  onChange={(e) => handleProjectChange(index, e)}
                />
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <input
                    className="form-control"
                    name="technologies"
                    placeholder="Technologies: React, Node.js"
                    value={item.technologies}
                    onChange={(e) => handleProjectChange(index, e)}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    className="form-control"
                    name="link"
                    placeholder="Project URL (optional)"
                    value={item.link}
                    onChange={(e) => handleProjectChange(index, e)}
                  />
                </div>
              </div>

              {formData.projects.length > 1 && (
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger mt-3"
                  onClick={() => removeProject(index)}
                >
                  Remove Project
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            className="btn btn-outline-primary align-self-start"
            onClick={addProject}
          >
            + Add Project
          </button>
        </div>

        <div className="d-flex flex-wrap gap-3">
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Profile"}
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary btn-lg"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </form>
    </div>
  );
}

export default Profile;
