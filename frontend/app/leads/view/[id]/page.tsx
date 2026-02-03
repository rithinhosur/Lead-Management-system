"use client";

import { useEffect, useState } from "react";

export default function ViewLeadPage({ params }: any) {
  const [lead, setLead] = useState<any>(null);
  const [attachments, setAttachments] = useState<any[]>([]);
  const [projectId, setProjectId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  /* ================= LOAD LEAD ================= */
  useEffect(() => {
    async function loadLead() {
      try {
        const res = await fetch(
          `http://localhost:5000/api/leads/${params.id}`
        );
        const data = await res.json();

        const leadData = data.lead || data;
        setLead(leadData);
        setAttachments(data.attachments || []);

        if (leadData.status === "Converted") {
          fetch(
            `http://localhost:5000/api/projects-module/by-lead/${leadData.id}`
          )
            .then((res) => res.json())
            .then((project) => setProjectId(project.id))
            .catch(() => {});
        }
      } catch {
        alert("Failed to load lead");
      } finally {
        setLoading(false);
      }
    }

    loadLead();
  }, [params.id]);

  if (loading) return <div className="page">Loading...</div>;
  if (!lead) return <div className="page">No lead found</div>;

  const statusColor = (status: string) => {
    switch (status) {
      case "New":
        return "#2563eb";
      case "Contacted":
        return "#f59e0b";
      case "Qualified":
        return "#16a34a";
      case "Lost":
        return "#dc2626";
      case "Converted":
        return "#7c3aed";
      default:
        return "#6b7280";
    }
  };

  return (
    <div className="page">
      <div className="card">
        {/* ===== HEADER ===== */}
        <div className="header">
          <div>
            <h1>Lead Details</h1>
            <span
              className="status"
              style={{ background: statusColor(lead.status) }}
            >
              {lead.status}
            </span>
          </div>

          <div className="actions">
            {lead.status !== "Converted" && (
              <a href={`/leads/edit/${lead.id}`} className="btn light">
                ✏️ Edit
              </a>
            )}

            {lead.status !== "Converted" && (
              <a
                href={`/leads/convert/${lead.id}`}
                className="btn primary"
              >
                🔁 Convert Lead
              </a>
            )}

            {lead.status === "Converted" && projectId && (
              <a
                href={`/projects/view/${projectId}`}
                className="btn primary"
              >
                📁 View Project
              </a>
            )}

            <a href="/leads" className="btn light">
              ⬅ Back
            </a>
          </div>
        </div>

        {/* ===== SECTIONS ===== */}
        <Section title="Client Information">
          <Grid>
            <Item label="Lead Title" value={lead.title} />
            <Item label="Client Name" value={lead.client_name} />
            <Item label="Position" value={lead.client_position} />
            <Item label="Contact" value={lead.client_contact} />
            <Item label="Email" value={lead.email} />
          </Grid>
        </Section>

        <Section title="Business Details">
          <Grid>
            <Item label="Company" value={lead.company} />
            <Item label="Website" value={lead.website} />
            <Item label="Project Type" value={lead.projectType?.name} />
            <Item label="Plant Capacity (kWp)" value={lead.plant_capacity} />
          </Grid>
        </Section>

        <Section title="Lead Details">
          <Grid>
            <Item label="Lead Type" value={lead.lead_type} />
            <Item label="Industry" value={lead.industry} />
            <Item label="Source" value={lead.source} />
            <Item label="Reference" value={lead.lead_reference} />
            <Item label="Assigned To" value={lead.lead_assigned_to} />
          </Grid>
        </Section>

        <Section title="Description">
          <p className="text">{lead.description || "-"}</p>
        </Section>

        <Section title="Address">
          <p className="text">{lead.address_line}</p>
          <p className="text">
            {lead.city}, {lead.state} - {lead.pincode}
          </p>
          <p className="text">{lead.country}</p>
          <p className="text">{lead.location}</p>
        </Section>

        <Section title="Attachments">
          {attachments.length > 0 ? (
            <div className="files">
              {attachments.map((file) => (
                <a
                  key={file.id}
                  href={`http://localhost:5000/uploads/${file.file_path}`}
                  target="_blank"
                  rel="noreferrer"
                  className="file"
                >
                  📎 {file.file_name}
                </a>
              ))}
            </div>
          ) : (
            <span className="muted">No attachments uploaded</span>
          )}
        </Section>
      </div>

      <style jsx>{styles}</style>
    </div>
  );
}

/* ================= UI HELPERS ================= */

function Section({ title, children }: any) {
  return (
    <div className="section">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

function Grid({ children }: any) {
  return <div className="grid">{children}</div>;
}

function Item({ label, value }: any) {
  return (
    <div className="item">
      <span>{label}</span>
      <p>{value || "-"}</p>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = `
.page {
  min-height: 100vh;
  background: #f4f6fb;
  padding: 30px;
}

.card {
  max-width: 1100px;
  margin: auto;
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 12px 35px rgba(0,0,0,0.08);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 30px;
}

.header h1 {
  margin: 0 0 6px;
}

.status {
  padding: 6px 14px;
  border-radius: 20px;
  color: white;
  font-size: 12px;
  font-weight: 600;
}

.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn {
  padding: 8px 16px;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 600;
  font-size: 14px;
}

.btn.primary {
  background: #2563eb;
  color: white;
}

.btn.light {
  background: #f1f5f9;
  color: #111827;
}

.section {
  background: #f9fafb;
  border-radius: 14px;
  padding: 20px;
  margin-bottom: 24px;
}

.section h3 {
  margin-bottom: 14px;
  font-size: 16px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

.item span {
  font-size: 12px;
  color: #6b7280;
}

.item p {
  margin-top: 4px;
  font-weight: 500;
}

.text {
  color: #374151;
  line-height: 1.6;
}

.files {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.file {
  padding: 8px 14px;
  border-radius: 10px;
  background: #eef2ff;
  color: #4338ca;
  font-weight: 600;
  text-decoration: none;
}

.muted {
  color: #6b7280;
}
`;
