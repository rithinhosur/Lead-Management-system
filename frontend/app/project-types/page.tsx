"use client";

import { useEffect, useState } from "react";

export default function ProjectTypesPage() {
  const [types, setTypes] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState(""); // ✅ ADDED
  const [editId, setEditId] = useState<number | null>(null);

  /* ================= LOAD PROJECT TYPES ================= */
  const load = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/project-types");
      const data = await res.json();
      setTypes(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load project types");
    }
  };

  useEffect(() => {
    load();
  }, []);

  /* ================= CREATE / UPDATE ================= */
  const save = async () => {
    if (!name.trim()) {
      alert("Project type name required");
      return;
    }

    try {
      if (editId) {
        await fetch(`http://localhost:5000/api/project-types/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, description }), // ✅ UPDATED
        });
      } else {
        await fetch("http://localhost:5000/api/project-types", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, description }), // ✅ UPDATED
        });
      }

      setName("");
      setDescription(""); // ✅ ADDED
      setEditId(null);
      load();
    } catch (err) {
      console.error(err);
      alert("Failed to save project type");
    }
  };

  /* ================= DELETE ================= */
  const remove = async (id: number) => {
    if (!confirm("Delete this project type?")) return;

    try {
      await fetch(`http://localhost:5000/api/project-types/${id}`, {
        method: "DELETE",
      });
      load();
    } catch (err) {
      console.error(err);
      alert("Failed to delete project type");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Project Types</h1>

        {/* ================= FORM ================= */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <input
            placeholder="Project Type Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          /> {/* ✅ ADDED */}

          <button onClick={save}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {/* ================= TABLE ================= */}
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th> {/* ✅ ADDED */}
              <th style={{ width: 150 }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {types.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.name}</td>
                <td>{t.description}</td> {/* ✅ ADDED */}
                <td>
                  <button
                    onClick={() => {
                      setEditId(t.id);
                      setName(t.name);
                      setDescription(t.description || ""); // ✅ ADDED
                    }}
                  >
                    ✏️
                  </button>

                  <button
                    style={{ marginLeft: 8 }}
                    onClick={() => remove(t.id)}
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))}

            {types.length === 0 && (
              <tr>
                <td colSpan={4} style={{ textAlign: "center" }}>
                  No project types
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
