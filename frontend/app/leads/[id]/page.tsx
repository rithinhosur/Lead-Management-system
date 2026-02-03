"use client";

import { useEffect, useState } from "react";

/* ===== DROPDOWN DATA ===== */
const LEAD_TYPES = ["Hot", "Warm", "Cold"];
const STATUSES = ["New", "Contacted", "Qualified", "Lost"];
const SOURCES = ["Website", "Referral", "Cold Call", "Email"];
const INDUSTRIES = ["Solar", "IT", "Manufacturing", "Education"];
const POSITIONS = ["Manager", "Owner", "Engineer"];
const ASSIGNED_TO = ["Admin", "Sales 1", "Sales 2"];
const REFERENCES = ["Google", "Friend", "Advertisement"];

export default function EditLeadPage({ params }: any) {
  const [lead, setLead] = useState<any>(null);
  const [attachments, setAttachments] = useState<any[]>([]);
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [projectTypes, setProjectTypes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<any>({});
  const [isConverted, setIsConverted] = useState(false);

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch(`http://localhost:5000/api/leads/${params.id}`);
        const data = await res.json();

        if (data.lead?.status === "Converted") {
          setIsConverted(true);
        } else {
          setLead(data.lead);
          setAttachments(data.attachments || []);
        }

        const ptRes = await fetch("http://localhost:5000/api/project-types");
        setProjectTypes(await ptRes.json());
      } catch {
        alert("Failed to load lead");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [params.id]);

  /* ================= HANDLERS ================= */
  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setLead((prev: any) => ({ ...prev, [name]: value }));
    setErrors((prev: any) => ({ ...prev, [name]: "" }));
  };

  /* ================= VALIDATION ================= */
  const validate = () => {
    const e: any = {};
    if (!lead.title?.trim()) e.title = "Lead title is required";
    if (!lead.client_name?.trim()) e.client_name = "Client name is required";
    if (!lead.project_type) e.project_type = "Project type is required";
    if (!lead.status) e.status = "Status is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ================= DELETE ATTACHMENT ================= */
  const deleteAttachment = async (id: number) => {
    if (!confirm("Delete this attachment?")) return;

    await fetch(`http://localhost:5000/api/leads/attachments/${id}`, {
      method: "DELETE",
    });

    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  /* ================= UPDATE ================= */
  const updateLead = async () => {
    if (!validate()) return;

    const formData = new FormData();
    Object.keys(lead).forEach((k) => {
      if (lead[k] !== null && k !== "id" && k !== "projectType") {
        formData.append(k, lead[k]);
      }
    });

    newFiles.forEach((f) => formData.append("attachments", f));

    await fetch(`http://localhost:5000/api/leads/${params.id}`, {
      method: "PUT",
      body: formData,
    });

    alert("Lead updated successfully");
    window.location.href = "/leads";
  };

  /* ================= LOADING ================= */
  if (loading) return <div className="page">Loading...</div>;

  /* ================= BLOCK CONVERTED ================= */
  if (isConverted) {
    return (
      <div className="page">
        <div className="card">
          <h1>Edit Lead</h1>
          <div className="warning">
            ⚠️ This lead has been converted into a project and cannot be edited.
          </div>
          <a href="/leads" className="back-btn">← Back to Leads</a>
        </div>
        <style jsx>{styles}</style>
      </div>
    );
  }

  if (!lead) return <div className="page">No lead found</div>;

  /* ================= EDIT FORM ================= */
  return (
    <div className="page">
      <div className="card">

        {/* HEADER */}
        <div className="header">
          <h1>Edit Lead</h1>
          <p>
            Editing <strong>{lead.title}</strong> (Client: {lead.client_name})
          </p>
          <span className="required-note">* Required fields</span>
        </div>

        {/* CLIENT INFORMATION */}
        <Section title="Client Information">
          <Grid>
            <Field label="Lead Title *" error={errors.title}>
              <input name="title" value={lead.title || ""} onChange={handleChange} />
            </Field>

            <Field label="Client Name *" error={errors.client_name}>
              <input name="client_name" value={lead.client_name || ""} onChange={handleChange} />
            </Field>

            <Field label="Client Position">
              <select name="client_position" value={lead.client_position || ""} onChange={handleChange}>
                <option value="">Select Position</option>
                {POSITIONS.map(p => <option key={p}>{p}</option>)}
              </select>
            </Field>

            <Field label="Contact Number">
              <input name="client_contact" value={lead.client_contact || ""} onChange={handleChange} />
            </Field>

            <Field label="Email">
              <input name="email" value={lead.email || ""} onChange={handleChange} />
            </Field>
          </Grid>
        </Section>

        {/* BUSINESS DETAILS */}
        <Section title="Business Details">
          <Grid>
            <Field label="Company">
              <input name="company" value={lead.company || ""} onChange={handleChange} />
            </Field>

            <Field label="Website">
              <input name="website" value={lead.website || ""} onChange={handleChange} />
            </Field>

            <Field label="Project Type *" error={errors.project_type}>
              <select name="project_type" value={lead.project_type || ""} onChange={handleChange}>
                <option value="">Select Project Type</option>
                {projectTypes.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </Field>

            <Field label="Plant Capacity (kWp)">
              <input name="plant_capacity" value={lead.plant_capacity || ""} onChange={handleChange} />
            </Field>
          </Grid>
        </Section>

        {/* LEAD DETAILS */}
        <Section title="Lead Details">
          <Grid>
            <Field label="Lead Type">
              <select name="lead_type" value={lead.lead_type || ""} onChange={handleChange}>
                <option value="">Select</option>
                {LEAD_TYPES.map(v => <option key={v}>{v}</option>)}
              </select>
            </Field>

            <Field label="Assigned To">
              <select name="lead_assigned_to" value={lead.lead_assigned_to || ""} onChange={handleChange}>
                <option value="">Select</option>
                {ASSIGNED_TO.map(v => <option key={v}>{v}</option>)}
              </select>
            </Field>

            <Field label="Lead Reference">
              <select name="lead_reference" value={lead.lead_reference || ""} onChange={handleChange}>
                <option value="">Select</option>
                {REFERENCES.map(v => <option key={v}>{v}</option>)}
              </select>
            </Field>

            <Field label="Source">
              <select name="source" value={lead.source || ""} onChange={handleChange}>
                <option value="">Select</option>
                {SOURCES.map(v => <option key={v}>{v}</option>)}
              </select>
            </Field>

            <Field label="Industry">
              <select name="industry" value={lead.industry || ""} onChange={handleChange}>
                <option value="">Select</option>
                {INDUSTRIES.map(v => <option key={v}>{v}</option>)}
              </select>
            </Field>

            <Field label="Status *" error={errors.status}>
              <select name="status" value={lead.status || ""} onChange={handleChange}>
                <option value="">Select Status</option>
                {STATUSES.map(v => <option key={v}>{v}</option>)}
              </select>
            </Field>
          </Grid>
        </Section>

        {/* DESCRIPTION ✅ ADDED */}
        <Section title="Description">
          <Field label="Lead Description">
            <textarea
              name="description"
              value={lead.description || ""}
              onChange={handleChange}
            />
          </Field>
        </Section>

        {/* ADDRESS DETAILS */}
        <Section title="Address Details">
          <Grid>
            <Field label="Address Line">
              <input name="address_line" value={lead.address_line || ""} onChange={handleChange} />
            </Field>

            <Field label="City">
              <input name="city" value={lead.city || ""} onChange={handleChange} />
            </Field>

            <Field label="State">
              <input name="state" value={lead.state || ""} onChange={handleChange} />
            </Field>

            <Field label="Pincode">
              <input name="pincode" value={lead.pincode || ""} onChange={handleChange} />
            </Field>

            <Field label="Country">
              <input name="country" value={lead.country || ""} onChange={handleChange} />
            </Field>

            <Field label="Location">
              <input name="location" value={lead.location || ""} onChange={handleChange} />
            </Field>
          </Grid>
        </Section>

        {/* ATTACHMENTS */}
        <Section title="Existing Attachments">
          {attachments.length === 0 && <p>No attachments uploaded</p>}
          {attachments.map(a => (
            <div key={a.id} className="attachment">
              <a href={`http://localhost:5000/${a.file_path}`} target="_blank">
                {a.file_name}
              </a>
              <button onClick={() => deleteAttachment(a.id)}>🗑</button>
            </div>
          ))}
        </Section>

        <Section title="Add New Attachments">
          <input
            type="file"
            multiple
            onChange={(e) =>
              setNewFiles(e.target.files ? Array.from(e.target.files) : [])
            }
          />
        </Section>

        <div className="actions">
          <button className="primary-btn" onClick={updateLead}>
            Update Lead
          </button>
        </div>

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

function Field({ label, error, children }: any) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
      {error && <small>{error}</small>}
    </div>
  );
}

/* ================= STYLES ================= */
const styles = `
.page { background:#f4f6fb; min-height:100vh; padding:32px; }
.card { max-width:1100px; margin:auto; background:#fff; border-radius:18px; padding:32px; box-shadow:0 12px 40px rgba(0,0,0,0.08); }
.section { background:#f9fafb; padding:22px; border-radius:14px; margin-bottom:26px; }
.grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:18px; }
.field label { font-size:12px; font-weight:600; margin-bottom:6px; display:block; }
.field input, .field select, .field textarea {
  width:100%;
  padding:10px 14px;
  border-radius:10px;
  border:1px solid #d1d5db;
}
.field textarea { min-height:100px; }
.field small { color:#dc2626; font-size:12px; }
.actions { display:flex; justify-content:flex-end; }
.primary-btn { background:#2563eb; color:white; padding:12px 32px; border-radius:12px; border:none; font-weight:700; }
.warning { background:#fef3c7; padding:18px; border-radius:12px; font-weight:600; }
.back-btn { display:inline-block; margin-top:20px; background:#2563eb; color:white; padding:10px 18px; border-radius:10px; text-decoration:none; }
.attachment { display:flex; justify-content:space-between; padding:10px; border:1px solid #e5e7eb; border-radius:8px; margin-bottom:8px; }
`;
