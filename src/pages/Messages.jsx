import { Navigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import CrudManager from "../components/CrudManager";
import PageHeader from "../components/PageHeader";

const fields = [
  ["firstname", "First Name"], ["lastname", "Last Name"], ["contactNumber", "Contact Number"],
  ["email", "Email", "email"], ["message", "Message"],
];

function Messages() {
  if (!useAuth().user) return <Navigate to="/signin" replace />;
  return (
    <>
      <PageHeader title="Messages" subtitle="Contact form submissions." />
      <section className="section">
        <div className="container">
          <CrudManager title="Contacts" path="/api/contacts" fields={fields} />
        </div>
      </section>
    </>
  );
}

export default Messages;
