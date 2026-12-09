
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const emptyFormValues = {
  firstName: "",
  lastName: "",
  contactNumber: "",
  emailAddress: "",
  message: "",
};

const REDIRECT_DELAY_MS = 3000;

function validateForm(values) {
  const errors = {};

  if (!values.firstName.trim()) errors.firstName = "First name is required.";
  if (!values.lastName.trim()) errors.lastName = "Last name is required.";

  if (!values.contactNumber.trim()) {
    errors.contactNumber = "Contact number is required.";
  } else if (values.contactNumber.replace(/\D/g, "").length < 10) {
    errors.contactNumber = "Enter a valid phone number.";
  }

  if (!values.emailAddress.trim()) {
    errors.emailAddress = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.emailAddress)) {
    errors.emailAddress = "Enter a valid email address.";
  }

  if (!values.message.trim()) errors.message = "Message is required.";

  return errors;
}

function ContactForm() {
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState(emptyFormValues);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const redirectTimer = useRef(null);

  useEffect(() => {
    return () => clearTimeout(redirectTimer.current);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormValues((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateForm(formValues);
    setFormErrors(validationErrors);
    setSubmitError("");

    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:3000/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstname: formValues.firstName,
          lastname: formValues.lastName,
          contactNumber: formValues.contactNumber,
          email: formValues.emailAddress,
          message: formValues.message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit your message.");
      }

      setIsSubmitted(true);
      setFormValues(emptyFormValues);

      redirectTimer.current = setTimeout(() => {
        navigate("/");
      }, REDIRECT_DELAY_MS);
    } catch (error) {
      setSubmitError(
        error.message || "Unable to connect to the server. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="form-success" role="status">
        <h2>Thank you!</h2>
        <p>
          Your message has been submitted successfully.
          Redirecting you to the Home page...
        </p>
      </div>
    );
  }

  const renderField = (name, label, type = "text") => (
    <div className="form-field">
      <label htmlFor={name}>
        {label} <span aria-hidden="true">*</span>
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={formValues[name]}
        onChange={handleChange}
        aria-invalid={Boolean(formErrors[name])}
        aria-describedby={formErrors[name] ? `${name}-error` : undefined}
      />

      {formErrors[name] && (
        <p id={`${name}-error`} className="form-error">
          {formErrors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        {renderField("firstName", "First Name")}
        {renderField("lastName", "Last Name")}
      </div>

      {renderField("contactNumber", "Contact Number", "tel")}
      {renderField("emailAddress", "Email Address", "email")}

      <div className="form-field">
        <label htmlFor="message">
          Message <span aria-hidden="true">*</span>
        </label>

        <textarea
          id="message"
          name="message"
          rows="5"
          value={formValues.message}
          onChange={handleChange}
          aria-invalid={Boolean(formErrors.message)}
          aria-describedby={
            formErrors.message ? "message-error" : undefined
          }
        />

        {formErrors.message && (
          <p id="message-error" className="form-error">
            {formErrors.message}
          </p>
        )}
      </div>

      {submitError && (
        <p className="form-error" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        className="btn btn--primary"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}

export default ContactForm;
