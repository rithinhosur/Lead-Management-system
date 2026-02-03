"use client";

import { useEffect, useState } from "react";
import { getProjectTypeById, updateProjectType } from "../../../../services/projectType.service";

export default function EditProjectType({ params }: any) {
  const [form, setForm] = useState<any>({ name: "", description: "" });

  useEffect(() => {
    getProjectTypeById(params.id).then(setForm);
  }, [params.id]);

  const save = async () => {
    await updateProjectType(params.id, form);
    window.location.href = "/project-types";
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Edit Project Type</h1>

      <input
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <br />
      <textarea
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <br />
      <button onClick={save}>Save</button>
    </div>
  );
}
