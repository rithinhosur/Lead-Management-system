"use client";

import { useEffect, useState } from "react";

export default function LeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [projectMap, setProjectMap] = useState<Record<number, number>>({}); // 🔥 ADD

  /* ================= LOAD LEADS (NO SERVICES) ================= */
  const load = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/leads");
      const data = await res.json();
      setLeads(data);

      // 🔥 LOAD PROJECT IDS FOR CONVERTED LEADS
      data.forEach((lead: any) => {
        if (lead.status === "Converted") {
          fetch(
            `http://localhost:5000/api/projects-module/by-lead/${lead.id}`
          )
            .then((res) => res.json())
            .then((project) => {
              setProjectMap((prev) => ({
                ...prev,
                [lead.id]: project.id,
              }));
            })
            .catch(() => {});
        }
      });
    } catch (err) {
      console.error(err);
      alert("Failed to load leads");
    }
  };

  useEffect(() => {
    load();
  }, []);

  /* ================= DELETE LEAD (NO SERVICES) ================= */
  const remove = async (id: number) => {
    if (!confirm("Are you sure you want to delete this lead?")) return;

    try {
      await fetch(`http://localhost:5000/api/leads/${id}`, {
        method: "DELETE",
      });
      load();
    } catch (err) {
      console.error(err);
      alert("Failed to delete lead");
    }
  };

  /* ================= STATUS COLOR ================= */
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
    <div className="container">
      <div className="card">
        {/* ================= HEADER ================= */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <div>
            <h1 style={{ marginBottom: 4 }}>Lead Management</h1>
            <p style={{ color: "#6b7280", fontSize: 14 }}>
              Manage, view and track all your leads
            </p>
          </div>

          {/* ================= TOP ACTION BUTTONS ================= */}
          <div style={{ display: "flex", gap: 12 }}>
            <a
              href="/project-types"
              style={{
                padding: "8px 14px",
                borderRadius: 8,
                background: "#f1f5f9",
                color: "#111827",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              📁 Project Types
            </a>

            <a
              href="/leads/create"
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                background: "#2563eb",
                color: "white",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              ➕ New Lead
            </a>
          </div>
        </div>

        {/* ================= TABLE ================= */}
        <div style={{ overflowX: "auto" }}>
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Client</th>
                <th>Company</th>
                <th>Project</th>
                <th>Status</th>
                <th style={{ width: 200 }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {leads.map((l) => (
                <tr
                  key={l.id}
                  style={{ transition: "background 0.2s" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#f8fafc")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <td>{l.id}</td>
                  <td style={{ fontWeight: 500 }}>{l.title}</td>
                  <td>{l.client_name}</td>
                  <td>{l.company}</td>
                  <td>{l.projectType?.name || "-"}</td>

                  {/* ================= STATUS BADGE ================= */}
                  <td>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: 20,
                        fontSize: 12,
                        fontWeight: 600,
                        color: "white",
                        background: statusColor(l.status),
                      }}
                    >
                      {l.status}
                    </span>
                  </td>

                  {/* ================= ACTION ICONS ================= */}
                  <td>
                    <div
                      style={{
                        display: "flex",
                        gap: 10,
                        alignItems: "center",
                        flexWrap: "wrap",
                      }}
                    >
                      <a
                        href={`/leads/view/${l.id}`}
                        title="View Lead"
                        style={{
                          padding: 6,
                          borderRadius: 6,
                          background: "#e5e7eb",
                          textDecoration: "none",
                        }}
                      >
                        👁
                      </a>

                      {/* 🔥 VIEW PROJECT LINK (ONLY IF CONVERTED) */}
                      {l.status === "Converted" && projectMap[l.id] && (
                        <a
                          href={`/projects/view/${projectMap[l.id]}`}
                          title="View Project"
                          style={{
                            padding: 6,
                            borderRadius: 6,
                            background: "#ede9fe",
                            textDecoration: "none",
                          }}
                        >
                          📂
                        </a>
                      )}

                      {/* 🔥 EDIT – ONLY IF NOT CONVERTED */}
                      {l.status !== "Converted" && (
                        <a
                          href={`/leads/${l.id}`}
                          title="Edit"
                          style={{
                            padding: 6,
                            borderRadius: 6,
                            background: "#dbeafe",
                            textDecoration: "none",
                          }}
                        >
                          ✏️
                        </a>
                      )}

                      {/* 🔥 DELETE – ONLY IF NOT CONVERTED */}
                      {l.status !== "Converted" && (
                        <button
                          title="Delete"
                          onClick={() => remove(l.id)}
                          style={{
                            padding: "6px 8px",
                            borderRadius: 6,
                            background: "#fee2e2",
                            border: "none",
                            cursor: "pointer",
                          }}
                        >
                          🗑
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {leads.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: "center" }}>
                    No leads found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
