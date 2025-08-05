import React, { useState } from 'react';
import './style.css';

function VolunteerForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    address: '',
    experience: '',
    message: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for volunteering!');
    console.log(form); // You can replace this with actual backend call
    setForm({
      name: '',
      email: '',
      phone: '',
      dob: '',
      address: '',
      experience: '',
      message: ''
    });
  };

  return (
    <section id="volunteer" className="form-section">
      <h2>Volunteer With Us</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          pattern="[0-9]{10}"
          title="Enter 10-digit phone number"
          required
        />

        <input
          type="date"
          name="dob"
          placeholder="Date of Birth"
          value={form.dob}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="experience"
          placeholder="Any past experience in volunteering?"
          value={form.experience}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Why do you want to volunteer?"
          value={form.message}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default VolunteerForm;

