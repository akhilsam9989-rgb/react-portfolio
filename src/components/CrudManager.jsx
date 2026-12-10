import { useEffect, useState } from "react";
import { useAuth } from "../AuthContext";
import { api } from "../api";

const standardFields = [
  ["title", "Title"], ["firstname", "First Name"], ["lastname", "Last Name"],
  ["email", "Email", "email"], ["completion", "Completion", "date"], ["description", "Description"],
];

/** Lists records for everyone; add, edit and delete controls are for admins. */
function CrudManager({ title, path, fields = standardFields, canCreate = true }) {
  const isAdmin = useAuth().user?.role === "admin";
  const empty = Object.fromEntries(fields.map(([name]) => [name, ""]));
  const [items, setItems] = useState([]);
  const [values, setValues] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const run = async (action) => {
    setError("");
    try {
      await action?.();
      setItems(await api(path));
    } catch (err) {
      setError(err.message);
    }
  };
  useEffect(() => { run(); }, [path]);

  const reset = () => { setValues(empty); setEditId(null); };

  const handleSubmit = (event) => {
    event.preventDefault();
    run(async () => {
      await api(editId ? `${path}/${editId}` : path, editId ? "PUT" : "POST", values);
      reset();
    });
  };

  const edit = (item) => {
    setEditId(item._id);
    setValues(Object.fromEntries(fields.map(([name, , type]) =>
      [name, type === "date" ? (item[name] || "").slice(0, 10) : item[name] || ""])));
  };

  return (
    <>
      <h2>{title}</h2>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="card-grid">
        {items.map((item) => (
          <article className="card" key={item._id}>
            {fields.map(([name, label, type]) => item[name] && (
              <p key={name}>
                <strong>{label}:</strong> {type === "date" ? item[name].slice(0, 10) : item[name]}
              </p>
            ))}
            {isAdmin && (
              <>
                <button className="btn btn--secondary" onClick={() => edit(item)}>Edit</button>{" "}
                <button className="btn btn--secondary"
                  onClick={() => window.confirm("Delete this record?") &&
                    run(async () => { await api(`${path}/${item._id}`, "DELETE"); reset(); })}>
                  Delete
                </button>
              </>
            )}
          </article>
        ))}
      </div>
      {!items.length && !error && <p>No records yet.</p>}
      {isAdmin && (canCreate || editId) && (
        <form className="card" onSubmit={handleSubmit}>
          <h3>{editId ? "Edit record" : "Add record"}</h3>
          {fields.map(([name, label, type = "text"]) => (
            <div className="form-field" key={name}>
              <label htmlFor={path + name}>{label}</label>
              <input id={path + name} type={type} value={values[name]}
                required={["title", "firstname", "lastname", "email"].includes(name)}
                onChange={(e) => setValues({ ...values, [name]: e.target.value })} />
            </div>
          ))}
          <button className="btn btn--primary">{editId ? "Save" : "Add"}</button>{" "}
          {editId && <button type="button" className="btn btn--secondary" onClick={reset}>Cancel</button>}
        </form>
      )}
    </>
  );
}

export default CrudManager;
