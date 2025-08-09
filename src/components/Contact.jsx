import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Cảm ơn ${form.name}, mình sẽ liên hệ qua email: ${form.email}`);
  };

  return (
    <section id="contact">
      <h2>Liên hệ</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Tên" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <textarea name="message" placeholder="Tin nhắn" onChange={handleChange} required></textarea>
        <button type="submit">Gửi</button>
      </form>
    </section>
  );
}

export default Contact;
