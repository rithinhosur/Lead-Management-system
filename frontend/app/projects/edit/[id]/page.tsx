"use client";

import { useEffect, useState } from "react";

export default function ProjectEditPage({ params }: any) {
  const projectId = params.id;

  const [projectTypes, setProjectTypes] = useState<any[]>([]);
  const [form, setForm] = useState({
    project_title: "",
    project_type: "",
    location: "",
    notes: "",
  });
  const [loading, setLoading] = useState(true);

  /* ================= LOAD PROJECT + PROJECT TYPES ================= */
  useEffect(() => {
    async function loadData() {
      try {
        const projectRes = await fetch(
          `http://localhost:5000/api/projects-module/${projectId}`
        );
        const projectData = await projectRes.json();

        setForm({
          project_title: projectData.project_title || "",
          project_type: projectData.project_type || "",
          location: projectData.location || "",
          notes: projectData.notes || "",
        });

        const ptRes = await fetch(
          "http://localhost:5000/api/project-types"
        );
        const ptData = await ptRes.json();
        setProjectTypes(ptData);
      } catch {
        alert("Failed to load project data");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [projectId]);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  /* ================= SAVE PROJECT ================= */
  const saveProject = async () => {
    if (!form.project_title || !form.project_type || !form.location) {
      alert("Please fill required fields");
      return;
    }

    try {
      await fetch(
        `http://localhost:5000/api/projects-module/${projectId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      alert("Project updated successfully");
      window.location.href = "/projects";
    } catch {
      alert("Failed to update project");
    }
  };

  if (loading) {
    return (
      <div className="page">
        <div className="card skeleton">
          <div className="line title"></div>
          <div className="line"></div>
          <div className="line"></div>
        </div>

        <style jsx>{styles}</style>
      </div>
    );
  }

  /* ================= UI ================= */
  return (
    <div className="page">
      <div className="card">
        <h1>Edit Project</h1>

        <div className="form-grid">
          <div className="field">
            <label>Project Title *</label>
            <input
              name="project_title"
              value={form.project_title}
              onChange={handleChange}
              placeholder="Enter project title"
            />
          </div>

          <div className="field">
            <label>Project Type *</label>
            <select
              name="project_type"
              value={form.project_type}
              onChange={handleChange}
            >
              <option value="">Select Project Type</option>
              {projectTypes.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="field full">
            <label>Location *</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="City / State"
            />
          </div>

          <div className="field full">
            <label>Notes</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={4}
              placeholder="Additional project notes"
            />
          </div>
        </div>

        <div className="actions">
          <button className="btn-primary" onClick={saveProject}>
            Save Changes
          </button>
          <a href="/projects" className="btn-secondary">
            Cancel
          </a>
        </div>
      </div>

      <style jsx>{styles}</style>
    </div>
  );
}

/* ================= STYLES ================= */
const styles = `
.page {
  min-height: 100vh;
  background: #f4f6fb;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px;
}

.card {
  width: 100%;
  max-width: 900px;
  background: #ffffff;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 12px 35px rgba(0,0,0,0.08);
}

h1 {
  margin-bottom: 24px;
  font-size: 26px;
  color: #1f2937;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.field {
  display: flex;
  flex-direction: column;
}

.field.full {
  grid-column: span 2;
}

label {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
}

input,
select,
textarea {
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid #d1d5db;
  font-size: 14px;
  background: #ffffff;
  color: #111827;
}

input::placeholder,
textarea::placeholder {
  color: #9ca3af;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 0 0 2px rgba(99,102,241,0.15);
}

.actions {
  margin-top: 30px;
  display: flex;
  gap: 14px;
}

.btn-primary {
  background: #4f46e5;
  color: #ffffff;
  border: none;
  padding: 12px 22px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
}

.btn-primary:hover {
  background: #4338ca;
}

.btn-secondary {
  text-decoration: none;
  padding: 12px 22px;
  border-radius: 10px;
  background: #eef2ff;
  color: #4338ca;
  font-weight: 600;
}

.btn-secondary:hover {
  background: #e0e7ff;
}

/* ===== Skeleton Loader ===== */
.skeleton .line {
  height: 16px;
  background: linear-gradient(90deg,#e5e7eb,#f3f4f6,#e5e7eb);
  background-size: 400% 100%;
  animation: shimmer 1.4s infinite;
  border-radius: 8px;
  margin-bottom: 12px;
}

.skeleton .title {
  height: 24px;
  width: 50%;
}

@keyframes shimmer {
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
}
`;
