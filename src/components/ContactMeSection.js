import React, { useState } from "react";

// Cada cuantificador excluye el separador que le sigue (@ y .), así el
// motor no prueba descomposiciones alternativas (runtime lineal).
const EMAIL_REGEX = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

export default function ContactMeSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: "hireMe",
    comment: "",
  });
  const [errors, setErrors] = useState({});
  const [submittedMessage, setSubmittedMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (!value.trim()) {
      setErrors((prev) => ({ ...prev, [name]: "Este campo es obligatorio." }));
    } else if (name === "email" && !EMAIL_REGEX.test(value)) {
      setErrors((prev) => ({ ...prev, email: "Ingresa un correo electrónico válido." }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Este campo es obligatorio.";
    if (!formData.email.trim()) {
      newErrors.email = "Este campo es obligatorio.";
    } else if (!EMAIL_REGEX.test(formData.email)) {
      newErrors.email = "Ingresa un correo electrónico válido.";
    }
    if (!formData.comment.trim()) newErrors.comment = "Este campo es obligatorio.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmittedMessage(`¡Gracias, ${formData.name}! Tu mensaje fue enviado.`);
    setFormData({ name: "", email: "", type: "hireMe", comment: "" });
  };

  return (
    <section
      id="contactme-section"
      style={{
        padding: "64px 24px",
        backgroundColor: "#512da8",
        color: "#ffffff",
      }}
    >
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>Contact me</h2>
        <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              style={{ width: "100%", padding: "10px", marginTop: "6px", borderRadius: "6px", color: "#111" }}
            />
            {errors.name && <small style={{ color: "#fca5a5" }}>{errors.name}</small>}
          </div>

          <div>
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              style={{ width: "100%", padding: "10px", marginTop: "6px", borderRadius: "6px", color: "#111" }}
            />
            {errors.email && <small style={{ color: "#fca5a5" }}>{errors.email}</small>}
          </div>

          <div>
            <label htmlFor="type">Type of enquiry</label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              style={{ width: "100%", padding: "10px", marginTop: "6px", borderRadius: "6px", color: "#111" }}
            >
              <option value="hireMe">Freelance project proposal</option>
              <option value="openSource">Open source consultancy session</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="comment">Your message</label>
            <textarea
              id="comment"
              name="comment"
              rows={5}
              value={formData.comment}
              onChange={handleChange}
              onBlur={handleBlur}
              style={{ width: "100%", padding: "10px", marginTop: "6px", borderRadius: "6px", color: "#111" }}
            />
            {errors.comment && <small style={{ color: "#fca5a5" }}>{errors.comment}</small>}
          </div>

          <button
            type="submit"
            style={{
              padding: "12px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#7c3aed",
              color: "#ffffff",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Submit
          </button>

          {submittedMessage && (
            <p style={{ color: "#86efac", fontWeight: 500 }}>{submittedMessage}</p>
          )}
        </form>
      </div>
    </section>
  );
}