import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;
const options = [
  {
    id: "classic",
    name: "Classic Professional",
    description: "Traditional, clean and ATS-friendly resume.",
  },
  {
    id: "modern",
    name: "Modern Two Column",
    description: "A modern sidebar-based professional resume.",
  },
  {
    id: "elegant",
    name: "Elegant Minimal",
    description: "Spacious typography with an editorial feel.",
  },
];

function ResumeTemplates() {
  const [selected, setSelected] = useState("classic");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_URL}/api/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();

      if (data.selectedResumeTemplate) {
        setSelected(data.selectedResumeTemplate);
      }
    };

    load();
  }, []);

  const save = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/api/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        selectedResumeTemplate: selected,
      }),
    });

    if (response.ok) {
      setMessage("Resume design saved!");
    } else {
      setMessage("Unable to save resume design.");
    }
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1>Choose Your Resume Design</h1>
        <p>Professional resume layouts for your career.</p>
      </div>

      <div className="row g-4">
        {options.map((item) => (
          <div className="col-lg-4" key={item.id}>
            <div
              className={`resume-choice resume-${item.id} ${
                selected === item.id ? "active" : ""
              }`}
              onClick={() => setSelected(item.id)}
            >
              <div className="resume-mini">
                {item.id === "classic" && (
                  <>
                    <h3>YOUR NAME</h3>
                    <hr />
                    <h5>PROFESSIONAL SUMMARY</h5>
                    <div className="resume-lines" />
                    <h5>EDUCATION</h5>
                    <div className="resume-lines" />
                    <h5>PROJECTS</h5>
                    <div className="resume-lines" />
                  </>
                )}

                {item.id === "modern" && (
                  <div className="mini-modern">
                    <aside>
                      <div className="mini-avatar" />
                      <h5>CONTACT</h5>
                      <div className="resume-lines" />
                      <h5>SKILLS</h5>
                      <div className="resume-lines" />
                    </aside>
                    <main>
                      <h3>YOUR NAME</h3>
                      <h5>EXPERIENCE</h5>
                      <div className="resume-lines" />
                      <h5>EDUCATION</h5>
                      <div className="resume-lines" />
                    </main>
                  </div>
                )}

                {item.id === "elegant" && (
                  <>
                    <p>CURRICULUM VITAE</p>
                    <h2>Your Name</h2>
                    <div className="resume-lines" />
                    <h4>ABOUT ME</h4>
                    <div className="resume-lines" />
                    <h4>SELECTED WORK</h4>
                    <div className="resume-lines" />
                  </>
                )}
              </div>

              <div className="p-3">
                <h4>{item.name}</h4>
                <p>{item.description}</p>
                <button
                  className="btn btn-outline-dark w-100"
                  onClick={() => setSelected(item.id)}
                >
                  {selected === item.id ? "Selected" : "Choose Resume"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-4">
        <button className="btn btn-dark px-5" onClick={save}>
          Save Resume Design
        </button>
        <button
          className="btn btn-outline-dark ms-2"
          onClick={() => navigate("/resume-preview")}
        >
          Preview Resume
        </button>
        <p className="mt-3">{message}</p>
      </div>
    </div>
  );
}

export default ResumeTemplates;
