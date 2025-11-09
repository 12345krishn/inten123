import React, { useState } from "react";
import "./ContactForm.css";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.message) {
      setStatus("All fields are required.");
      return;
    }
    if (!validateEmail(form.email)) {
      setStatus("Invalid email format.");
      return;
    }

    try {
      const res = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("Form Submitted");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("Submission failed. Try again.");
      }
    } catch {
      setStatus("Error connecting to the server.");
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h2>Contact Us</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input type="tel" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <textarea name="message" rows="5" placeholder="Message" value={form.message} onChange={handleChange}></textarea>
        <button type="submit">Send</button>
        {status && <p className="status">{status}</p>}
      </form>
    </section>
  );
};

export default Contact;
