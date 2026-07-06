import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Message Sent Successfully ✅");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center px-6 py-12">

      <div className="w-full max-w-5xl bg-white shadow-2xl rounded-3xl overflow-hidden grid md:grid-cols-2">

        {/* LEFT SIDE INFO */}
        <div className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white p-10 flex flex-col justify-center">

          <h1 className="text-4xl font-extrabold mb-4">
            Contact Us
          </h1>

          <p className="mb-6 text-blue-100">
            We are always here to help you. Feel free to reach out for appointments,
            emergencies or any queries.
          </p>

          <div className="space-y-3 text-sm">

            <p>📍 Address: Kolar Road, Bhopal, Madhya Pradesh</p>
            <p>📞 Phone: +91 9669690836</p>
            <p>📧 Email: Clinicarehospital08@gmail.com</p>

          </div>

          <div className="mt-8 text-sm text-blue-100">
            24/7 Emergency Services Available 🚑
          </div>

        </div>

        {/* RIGHT SIDE FORM */}
        <div className="p-10">

          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Send Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              rows="5"
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            ></textarea>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 rounded-xl font-bold hover:opacity-90 transition"
            >
              Send Message 
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Contact;