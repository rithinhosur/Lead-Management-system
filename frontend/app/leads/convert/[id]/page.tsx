"use client";

import { useEffect, useState } from "react";

export default function ConvertLeadPage({ params }: any) {
  const leadId = params.id;

  const [lead, setLead] = useState<any>(null);
  const [projectTypes, setProjectTypes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  /* ================= FORM STATE ================= */
  const [form, setForm] = useState({
    project_title: "",
    project_type: "",
    location: "",
    notes: "",
  });

  /* ================= LOAD LEAD + PROJECT TYPES ================= */
  useEffect(() => {
    async function loadData() {
      try {
        // 1️⃣ Load lead
        const leadRes = await fetch(
          `http://localhost:5000/api/leads/${leadId}`
        );
        const leadData = await leadRes.json();
        const leadInfo = leadData.lead || leadData;

        setLead(leadInfo);

        // 🔥 PREFILL FORM FROM LEAD (MENTOR REQUIREMENT)
        setForm({
          project_title: leadInfo.title || "",
          project_type: leadInfo.project_type || "",
          location: leadInfo.location || "",
          notes: leadInfo.description || "",
        });

        // 2️⃣ Load project types
        const ptRes = await fetch(
          "http://localhost:5000/api/project-types"
        );
        const ptData = await ptRes.json();
        setProjectTypes(ptData);
      } catch (err) {
        alert("Failed to load data");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [leadId]);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  /* ================= CONVERT LEAD ================= */
  const convertLead = async () => {
    if (!form.project_title || !form.project_type || !form.location) {
      alert("Please fill required fields");
      return;
    }

    try {
      await fetch("http://localhost:5000/api/projects/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lead_id: leadId,
          project_title: form.project_title,
          location: form.location,
          notes: form.notes,
        }),
      });

      alert("Lead converted successfully");

      // ✅ FIX: redirect to existing page (NO 404)
      window.location.href = "/leads";
    } catch {
      alert("Conversion failed");
    }
  };

  if (loading) return <p>Loading...</p>;

  /* ================= UI ================= */
  return (
    <div className="container">
      <div className="card">
        <h1>Convert Lead</h1>

        <div className="info-box">
          <p><strong>Client:</strong> {lead?.client_name}</p>
          <p><strong>Lead Title:</strong> {lead?.title}</p>
        </div>

        <div className="form-grid">
          {/* 🔥 Project Title (Prefilled, Editable) */}
          <div>
            <label>Project Title *</label>
            <input
              name="project_title"
              value={form.project_title}
              onChange={handleChange}
            />
          </div>

          {/* 🔥 Project Type (Prefilled, Editable) */}
          <div>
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

          {/* 🔥 Location (Prefilled if exists) */}
          <div>
            <label>Location *</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* 🔥 Notes / Description (Prefilled, Editable) */}
        <div style={{ marginTop: 20 }}>
          <label>Notes</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows={4}
          />
        </div>

        <br />
        <button className="btn-primary" onClick={convertLead}>
          Convert Lead
        </button>
      </div>
    </div>
  );
}
