"use client";

import { useEffect, useState } from "react";

export default function ProjectViewPage({ params }: any) {
  const projectId = params.id;

  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  /* ================= LOAD PROJECT ================= */
  useEffect(() => {
    async function loadProject() {
      try {
        const res = await fetch(
          `http://localhost:5000/api/projects-module/${projectId}`
        );
        const data = await res.json();
        setProject(data);
      } catch {
        alert("Failed to load project");
      } finally {
        setLoading(false);
      }
    }

    loadProject();
  }, [projectId]);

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

  if (!project) {
    return (
      <div className="page">
        <div className="card empty">
          <h2>Project Not Found</h2>
          <a href="/projects" className="btn-secondary">
            Back to Projects
          </a>
        </div>

        <style jsx>{styles}</style>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="card">
        <h1>Project Details</h1>

        <div className="grid">
          <div className="item">
            <span>Project Title</span>
            <p>{project.project_title}</p>
          </div>

          <div className="item">
            <span>Project Type</span>
            <p>{project.projectType?.name || "-"}</p>
          </div>

          <div className="item">
            <span>Location</span>
            <p>{project.location || "-"}</p>
          </div>

          <div className="item full">
            <span>Notes</span>
            <p>{project.notes || "-"}</p>
          </div>

          <div className="item">
            <span>Related Lead ID</span>
            <p>{project.lead_id}</p>
          </div>
        </div>

        <div className="actions">
          <a href="/projects" className="btn-secondary">
            ← Back to Projects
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
  align-items: center;
  justify-content: center;
  padding: 30px;
}

.card {
  width: 100%;
  max-width: 850px;
  background: #ffffff;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

.card h1 {
  font-size: 26px;
  margin-bottom: 25px;
  color: #1f2937;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.item {
  background: #f9fafb;
  padding: 16px 18px;
  border-radius: 12px;
}

.item.full {
  grid-column: span 2;
}

.item span {
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.item p {
  margin-top: 6px;
  font-size: 15px;
  color: #111827;
  line-height: 1.6;
  word-break: break-word;
}

.actions {
  margin-top: 30px;
  display: flex;
  justify-content: flex-end;
}

.btn-secondary {
  text-decoration: none;
  background: #eef2ff;
  color: #4338ca;
  padding: 10px 18px;
  border-radius: 10px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background: #e0e7ff;
}

/* ===== SKELETON LOADER ===== */
.skeleton .line {
  height: 16px;
  background: linear-gradient(
    90deg,
    #e5e7eb 25%,
    #f3f4f6 37%,
    #e5e7eb 63%
  );
  background-size: 400% 100%;
  animation: shimmer 1.4s ease infinite;
  border-radius: 8px;
  margin-bottom: 14px;
}

.skeleton .title {
  height: 24px;
  width: 60%;
}

@keyframes shimmer {
  0% {
    background-position: 100% 0;
  }
  100% {
    background-position: -100% 0;
  }
}

/* ===== EMPTY STATE ===== */
.empty {
  text-align: center;
}

.empty h2 {
  margin-bottom: 20px;
  color: #374151;
}
`;
