"use client";

import { useEffect, useState } from "react";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  /* ================= LOAD PROJECTS ================= */
  useEffect(() => {
    async function loadProjects() {
      try {
        const res = await fetch("http://localhost:5000/api/projects-module");
        const data = await res.json();
        setProjects(data);
      } catch {
        alert("Failed to load projects");
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <div className="card skeleton">
          <div className="line title"></div>
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
        </div>

        <style jsx>{styles}</style>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="card">
        <div className="header">
          <h1>Projects</h1>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Project Title</th>
                <th>Project Type</th>
                <th>Location</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {projects.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td className="title">{p.project_title}</td>
                  <td>{p.projectType?.name || "-"}</td>
                  <td>{p.location || "-"}</td>
                  <td className="actions">
                    <a className="btn view" href={`/projects/view/${p.id}`}>
                      View
                    </a>
                    <a className="btn edit" href={`/projects/edit/${p.id}`}>
                      Edit
                    </a>
                  </td>
                </tr>
              ))}

              {projects.length === 0 && (
                <tr>
                  <td colSpan={5} className="empty">
                    No projects found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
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
  padding: 30px;
  display: flex;
  justify-content: center;
}

.card {
  width: 100%;
  max-width: 1100px;
  background: #ffffff;
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 12px 35px rgba(0,0,0,0.08);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

h1 {
  font-size: 26px;
  color: #1f2937;
}

.table-wrapper {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: #f9fafb;
}

th {
  text-align: left;
  font-size: 13px;
  font-weight: 700;
  color: #374151;
  padding: 14px;
  border-bottom: 1px solid #e5e7eb;
}

td {
  padding: 14px;
  font-size: 14px;
  color: #111827;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
}

tbody tr:hover {
  background: #f9fafb;
}

td.title {
  font-weight: 600;
}

td.actions {
  text-align: right;
  white-space: nowrap;
}

.btn {
  text-decoration: none;
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  margin-left: 8px;
  display: inline-block;
}

.btn.view {
  background: #eef2ff;
  color: #4338ca;
}

.btn.view:hover {
  background: #e0e7ff;
}

.btn.edit {
  background: #ecfeff;
  color: #0369a1;
}

.btn.edit:hover {
  background: #cffafe;
}

.empty {
  text-align: center;
  padding: 30px;
  color: #6b7280;
}

/* ===== Skeleton Loader ===== */
.skeleton .line {
  height: 16px;
  background: linear-gradient(90deg,#e5e7eb,#f3f4f6,#e5e7eb);
  background-size: 400% 100%;
  animation: shimmer 1.4s infinite;
  border-radius: 8px;
  margin-bottom: 14px;
}

.skeleton .title {
  height: 24px;
  width: 40%;
}

@keyframes shimmer {
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
}
`;
