"use client";

import { useEffect, useState } from "react";

/* ===== DROPDOWN DATA ===== */
const LEAD_TYPES = ["Hot", "Warm", "Cold"];
const STATUSES = ["New", "Contacted", "Qualified", "Lost"];
const SOURCES = ["Website", "Referral", "Cold Call", "Email"];
const INDUSTRIES = ["Solar", "IT", "Manufacturing", "Education"];
const ASSIGNED_TO = ["Admin", "Sales 1", "Sales 2"];
const REFERENCES = ["Google", "Friend", "Advertisement"];
const POSITIONS = ["Manager", "Owner", "Engineer"];

export default function CreateLeadPage() {
  const [projectTypes, setProjectTypes] = useState<any[]>([]);
  const [errors, setErrors] = useState<any>({});

  const [form, setForm] = useState<any>({
    title: "",
    client_name: "",
    client_position: "",
    client_contact: "",
    email: "",
    company: "",
    website: "",
    project_type: "",
    plant_capacity: "",
    lead_type: "",
    lead_reference: "",
    industry: "",
    source: "",
    status: "New",
    lead_assigned_to: "",
    description: "",
    address_line: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
    location: "",
    attachments: [],
  });

  /* ================= LOAD PROJECT TYPES ================= */
  useEffect(() => {
    fetch("http://localhost:5000/api/project-types")
      .then((res) => res.json())
      .then(setProjectTypes)
      .catch(() => alert("Failed to load project types"));
  }, []);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setForm((prev: any) => ({ ...prev, [name]: value }));
    setErrors((prev: any) => ({ ...prev, [name]: "" }));
  };

  /* ================= VALIDATION ================= */
  const validate = () => {
    const e: any = {};

    if (!form.title.trim()) e.title = "Lead title is required";
    if (!form.client_name.trim()) e.client_name = "Client name is required";
    if (!form.project_type) e.project_type = "Project type is required";
    if (!form.status) e.status = "Status is required";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ================= SAVE ================= */
  const saveLead = async () => {
    if (!validate()) return;

    const formData = new FormData();
    Object.keys(form).forEach((k) => {
      if (k !== "attachments" && form[k] !== "")
        formData.append(k, form[k]);
    });

    form.attachments.forEach((f: File) =>
      formData.append("attachments", f)
    );

    try {
      await fetch("http://localhost:5000/api/leads", {
        method: "POST",
        body: formData,
      });
      alert("Lead created successfully");
      window.location.href = "/leads";
    } catch {
      alert("Failed to save lead");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <div className="header">
          <h1>Create New Lead</h1>
          <p>Fields marked with * are mandatory</p>
        </div>

        {/* ===== CLIENT INFO ===== */}
        <Section title="Client Information">
          <Grid>
            <Field label="Lead Title *" error={errors.title}>
              <input
                name="title"
                placeholder="e.g. Rooftop Solar Installation"
                value={form.title}
                onChange={handleChange}
              />
            </Field>

            <Field label="Client Name *" error={errors.client_name}>
              <input
                name="client_name"
                placeholder="e.g. Rahul Sharma"
                value={form.client_name}
                onChange={handleChange}
              />
            </Field>

            <Field label="Client Position">
              <select
                name="client_position"
                value={form.client_position}
                onChange={handleChange}
              >
                <option value="">Select Position</option>
                {POSITIONS.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>

            <Field label="Contact Number">
              <input
                name="client_contact"
                placeholder="e.g. 9876543210"
                value={form.client_contact}
                onChange={handleChange}
              />
            </Field>

            <Field label="Email">
              <input
                name="email"
                placeholder="e.g. client@email.com"
                value={form.email}
                onChange={handleChange}
              />
            </Field>
          </Grid>
        </Section>

        {/* ===== BUSINESS DETAILS ===== */}
        <Section title="Business Details">
          <Grid>
            <Field label="Company">
              <input
                name="company"
                placeholder="e.g. ABC Pvt Ltd"
                value={form.company}
                onChange={handleChange}
              />
            </Field>

            <Field label="Website">
              <input
                name="website"
                placeholder="e.g. www.company.com"
                value={form.website}
                onChange={handleChange}
              />
            </Field>

            <Field label="Project Type *" error={errors.project_type}>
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
            </Field>

            <Field label="Plant Capacity">
              <input
                name="plant_capacity"
                placeholder="e.g. 25 kWp"
                value={form.plant_capacity}
                onChange={handleChange}
              />
            </Field>
          </Grid>
        </Section>

        {/* ===== LEAD DETAILS ===== */}
        <Section title="Lead Details">
          <Grid>
            <Field label="Lead Type">
              <select name="lead_type" value={form.lead_type} onChange={handleChange}>
                <option value="">Select Lead Type</option>
                {LEAD_TYPES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>

            <Field label="Lead Reference">
              <select
                name="lead_reference"
                value={form.lead_reference}
                onChange={handleChange}
              >
                <option value="">How did you get this lead?</option>
                {REFERENCES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>

            <Field label="Industry">
              <select name="industry" value={form.industry} onChange={handleChange}>
                <option value="">Select Industry</option>
                {INDUSTRIES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>

            <Field label="Source">
              <select name="source" value={form.source} onChange={handleChange}>
                <option value="">Lead Source</option>
                {SOURCES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>

            <Field label="Assigned To">
              <select
                name="lead_assigned_to"
                value={form.lead_assigned_to}
                onChange={handleChange}
              >
                <option value="">Select Sales Person</option>
                {ASSIGNED_TO.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>

            <Field label="Status *" error={errors.status}>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                {STATUSES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>
          </Grid>
        </Section>

        {/* ===== DESCRIPTION ===== */}
        <Section title="Description">
          <textarea
            name="description"
            placeholder="Briefly describe client requirement or discussion"
            value={form.description}
            onChange={handleChange}
          />
        </Section>

        {/* ===== ADDRESS ===== */}
        <Section title="Address">
          <Grid>
            <textarea
              name="address_line"
              placeholder="Street, building, area"
              value={form.address_line}
              onChange={handleChange}
            />
            <input name="city" placeholder="City" value={form.city} onChange={handleChange} />
            <input name="state" placeholder="State" value={form.state} onChange={handleChange} />
            <input name="pincode" placeholder="Pincode" value={form.pincode} onChange={handleChange} />
            <input name="country" value={form.country} onChange={handleChange} />
            <input name="location" placeholder="Google map location" value={form.location} onChange={handleChange} />
          </Grid>
        </Section>

        {/* ===== ATTACHMENTS (IMPROVED) ===== */}
        <Section title="Attachments">
          <Field label="Upload Documents / Images">
            <input
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              onChange={(e) =>
                setForm((p: any) => ({
                  ...p,
                  attachments: e.target.files
                    ? Array.from(e.target.files)
                    : [],
                }))
              }
            />
            <small style={{ color: "#6b7280" }}>
              Allowed formats: PDF, JPG, PNG, DOC, DOCX • Max size: 5 MB per file
            </small>
          </Field>
        </Section>

        {/* ===== ACTION ===== */}
        <div className="footer">
          <button className="btn-primary" onClick={saveLead}>
            Save Lead
          </button>
        </div>
      </div>

      <style jsx>{styles}</style>
    </div>
  );
}

/* ================= HELPERS ================= */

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
    <div>
      <label>{label}</label>
      {children}
      {error && <small>{error}</small>}
    </div>
  );
}

/* ================= STYLES ================= */

const styles = `
.page {
  background: #f4f6fb;
  min-height: 100vh;
  padding: 30px;
}

.card {
  max-width: 1100px;
  margin: auto;
  background: white;
  border-radius: 18px;
  padding: 32px;
  box-shadow: 0 12px 40px rgba(0,0,0,0.08);
}

.section {
  background: #f9fafb;
  border-radius: 14px;
  padding: 20px;
  margin-bottom: 24px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}

input, select, textarea {
  width: 100%;
  height: 44px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid #d1d5db;
  font-size: 14px;
}

textarea {
  height: auto;
  min-height: 100px;
}

label {
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 6px;
  display: block;
}

small {
  display: block;
  margin-top: 6px;
}

.btn-primary {
  background: #2563eb;
  color: white;
  padding: 12px 28px;
  border-radius: 12px;
  border: none;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

.footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 30px;
}
`;
