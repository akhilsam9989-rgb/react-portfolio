import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { api } from "../api";
import PageHeader from "../components/PageHeader";

function AuthForm({ isSignUp }) {
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const { signin } = useAuth();
  const navigate = useNavigate();
  const title = isSignUp ? "Sign Up" : "Sign In";
  const fields = isSignUp ? ["name", "email", "password"] : ["email", "password"];

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (isSignUp) await api("/api/users", "POST", values);
      await signin(values.email, values.password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <PageHeader title={title} subtitle="Access your account." />
      <section className="section">
        <form className="container card" onSubmit={handleSubmit}>
          {fields.map((field) => (
            <div className="form-field" key={field}>
              <label htmlFor={field}>{field[0].toUpperCase() + field.slice(1)}</label>
              <input
                id={field}
                type={field === "name" ? "text" : field}
                value={values[field]}
                minLength={field === "password" ? 6 : undefined}
                required
                onChange={(e) => setValues({ ...values, [field]: e.target.value })}
              />
            </div>
          ))}
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="btn btn--primary">{title}</button>
        </form>
      </section>
    </>
  );
}

export default AuthForm;
