import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import config from "./config";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    rollNo: "",
    gender: "",
    skills: []
  });
  const [message, setMessage] = useState(null);
  
  const API = config.API_URL;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSkillsChange = (e) => {
    const { value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      skills: checked 
        ? [...prev.skills, value]
        : prev.skills.filter(skill => skill !== value)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (!formData.name || !formData.rollNo || !formData.gender || !formData.skills.length) {
      setMessage({ type: "danger", text: "All fields are required" });
      return;
    }

    try {
      const res = await fetch(`${API}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");

      setMessage({ type: "success", text: "Student data saved successfully" });

      // Reset form
      setFormData({
        name: "",
        rollNo: "",
        gender: "",
        skills: []
      });
    } catch (err) {
      console.error(err);
      setMessage({ type: "danger", text: err.message });
    }
  };

  return (
    <div className="container py-4">
      <div className="card mx-auto" style={{ maxWidth: 700 }}>
        <div className="card-body">
          <h4 className="card-title mb-3">Student Registration Form</h4>

          {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                className="form-control"
                placeholder="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <input
                className="form-control"
                placeholder="Roll Number"
                name="rollNo"
                value={formData.rollNo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="d-block mb-2">Gender</label>
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  id="male"
                  value="male"
                  checked={formData.gender === "male"}
                  onChange={handleChange}
                  required
                />
                <label className="form-check-label" htmlFor="male">Male</label>
              </div>
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  id="female"
                  value="female"
                  checked={formData.gender === "female"}
                  onChange={handleChange}
                  required
                />
                <label className="form-check-label" htmlFor="female">Female</label>
              </div>
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  id="other"
                  value="other"
                  checked={formData.gender === "other"}
                  onChange={handleChange}
                  required
                />
                <label className="form-check-label" htmlFor="other">Other</label>
              </div>
            </div>

            <div className="mb-3">
              <label className="d-block mb-2">Skills</label>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="skills"
                  id="javascript"
                  value="JavaScript"
                  checked={formData.skills.includes("JavaScript")}
                  onChange={handleSkillsChange}
                />
                <label className="form-check-label" htmlFor="javascript">JavaScript</label>
              </div>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="skills"
                  id="python"
                  value="Python"
                  checked={formData.skills.includes("Python")}
                  onChange={handleSkillsChange}
                />
                <label className="form-check-label" htmlFor="python">Python</label>
              </div>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="skills"
                  id="java"
                  value="Java"
                  checked={formData.skills.includes("Java")}
                  onChange={handleSkillsChange}
                />
                <label className="form-check-label" htmlFor="java">Java</label>
              </div>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="skills"
                  id="react"
                  value="React"
                  checked={formData.skills.includes("React")}
                  onChange={handleSkillsChange}
                />
                <label className="form-check-label" htmlFor="react">React</label>
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;