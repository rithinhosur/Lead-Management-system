"use client";

export default function HomePage() {
  return (
    <div className="page">
      {/* ===== HERO ===== */}
      <div className="hero">
        <h1>Lead Management System</h1>
        <p>
          Manage leads, convert them into projects, and track everything from a
          single dashboard.
        </p>
      </div>

      {/* ===== DASHBOARD CARDS ===== */}
      <div className="grid">
        <a href="/leads" className="card">
          <div className="icon">📋</div>
          <h3>Leads</h3>
          <p>Create, manage and convert leads into projects.</p>
        </a>

        <a href="/projects" className="card">
          <div className="icon">📁</div>
          <h3>Projects</h3>
          <p>View converted projects and manage progress.</p>
        </a>

        <a href="/project-types" className="card">
          <div className="icon">🗂</div>
          <h3>Project Types</h3>
          <p>Define and manage different project categories.</p>
        </a>
      </div>

      {/* ===== FOOTER ===== */}
      <div className="footer">
        <span>© {new Date().getFullYear()} Lead Management System</span>
      </div>

      <style jsx>{styles}</style>
    </div>
  );
}

/* ================= STYLES ================= */
const styles = `
.page {
  min-height: 100vh;
  background: linear-gradient(135deg, #eef2ff, #f8fafc);
  padding: 60px 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* HERO */
.hero {
  text-align: center;
  max-width: 700px;
  margin-bottom: 50px;
}

.hero h1 {
  font-size: 40px;
  font-weight: 800;
  color: #1f2937;
  margin-bottom: 12px;
}

.hero p {
  font-size: 16px;
  color: #4b5563;
  line-height: 1.6;
}

/* GRID */
.grid {
  width: 100%;
  max-width: 1000px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
}

/* CARD */
.card {
  background: white;
  border-radius: 18px;
  padding: 28px;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 12px 30px rgba(0,0,0,0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 40px rgba(0,0,0,0.12);
}

.icon {
  font-size: 36px;
  margin-bottom: 16px;
}

.card h3 {
  font-size: 20px;
  margin-bottom: 8px;
  color: #111827;
}

.card p {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
}

/* FOOTER */
.footer {
  margin-top: 60px;
  font-size: 13px;
  color: #6b7280;
}
`;
