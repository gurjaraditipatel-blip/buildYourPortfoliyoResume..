import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;
const templates = [
  {
    id: "minimal",
    name: "Minimal Portfolio",
    description: "Clean, elegant and professional layout.",
    className: "template-minimal",
  },
  {
    id: "creative",
    name: "Creative Portfolio",
    description: "Bold editorial style for creative people.",
    className: "template-creative",
  },
  {
    id: "developer",
    name: "Developer Portfolio",
    description: "Modern technical layout for developers.",
    className: "template-developer",
  },
];

function Templates() {
  const [selected, setSelected] = useState("minimal");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadTemplate = async () => {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/api/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();

      if (data.selectedPortfolioTemplate) {
        setSelected(data.selectedPortfolioTemplate);
      }
    };

    loadTemplate();
  }, []);

  const saveTemplate = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/api/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        selectedPortfolioTemplate: selected,
      }),
    });

    if (response.ok) {
      setMessage("Portfolio template saved successfully!");
    } else {
      setMessage("Unable to save template.");
    }
  };

  return (
    <div className="template-page container py-5">
      <div className="text-center mb-5">
        <h1>Choose Your Portfolio Style</h1>
        <p>Pick a design that represents your personality.</p>
      </div>

      <div className="row g-4">
        {templates.map((template) => (
          <div className="col-lg-4" key={template.id}>
            <div
              className={`template-option ${template.className} ${
                selected === template.id ? "active" : ""
              }`}
              onClick={() => setSelected(template.id)}
            >
              <div className="template-mock">
                <div className="mock-top">
                  <span>PORTFOLIO</span>
                  <span>ABOUT · WORK</span>
                </div>
                <div className="mock-content">
                  <span className="mock-small">HELLO, I'M</span>
                  <div className="mock-heading">Your Name.</div>
                  <div className="mock-line" />
                  <div className="mock-line short" />
                  <div className="mock-blocks">
                    <div />
                    <div />
                  </div>
                </div>
              </div>

              <div className="p-3">
                <h4>{template.name}</h4>
                <p>{template.description}</p>
                <button
                  className="btn btn-outline-dark w-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(template.id);
                  }}
                >
                  {selected === template.id ? "Selected" : "Choose Design"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-4">
        <button className="btn btn-dark px-5" onClick={saveTemplate}>
          Save Portfolio Design
        </button>

        <button
          className="btn btn-outline-dark ms-2"
          onClick={() => navigate("/preview")}
        >
          View Portfolio
        </button>

        <p className="mt-3">{message}</p>
      </div>
    </div>
  );
}

export default Templates;
