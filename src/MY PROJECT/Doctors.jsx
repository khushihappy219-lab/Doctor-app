import React, { useState, useEffect } from "react";

import doc1 from "../assets/doctor1.png";
import doc2 from "../assets/doctor2.png";
import doc3 from "../assets/doctor3.png";
import doc4 from "../assets/doctor 4.png";
import doc5 from "../assets/doctor 5.png";
import doc6 from "../assets/doctor 6.png";
import doc7 from "../assets/doctor 7.png";
import doc8 from "../assets/doctor 8.png";
import doc9 from "../assets/doctor9.png";
import doc10 from "../assets/doctor10.png";
import doc11 from "../assets/doctor11.png";
import doc12 from "../assets/doctor12.png";

const doctors = [
  { id: 1, image: doc1, name: "Dr. JI Chang", specialization: "Cardiologist", experience: "10+ Years", status: "Available" },
  { id: 2, image: doc2, name: "Dr. Utpal Kumar", specialization: "ENT Specialist", experience: "8+ Years", status: "Available" },
  { id: 3, image: doc3, name: "Dr. Shiv Farkale", specialization: "Neurologist", experience: "12+ Years", status: "Available" },
  { id: 4, image: doc4, name: "Dr. Siddharth Israni", specialization: "Psychologist", experience: "9+ Years", status: "Busy" },
  { id: 5, image: doc5, name: "Dr. Ritik Singh", specialization: "Ophthalmologist", experience: "15+ Years", status: "Available" },
  { id: 6, image: doc6, name: "Dr. Lucky Negi", specialization: "Orthopedic", experience: "7+ Years", status: "Available" },
  { id: 7, image: doc7, name: "Dr. Deeksha Koli", specialization: "Dermatologist", experience: "6+ Years", status: "Busy" },
  { id: 8, image: doc8, name: "Dr. Khushi Malviya", specialization: "Pediatrician", experience: "10+ Years", status: "Available" },
  { id: 9, image: doc9, name: "Dr. Aniket Badhoni", specialization: "Pulmonologist", experience: "15+ Years", status: "Available" },
  { id: 10, image: doc10, name: "Dr. Shraddha Arya", specialization: "Dentist", experience: "10+ Years", status: "Available" },
  { id: 11, image: doc11, name: "Dr. Aradhana Sinha", specialization: "Gynaecologist", experience: "8+ Years", status: "Available" },
  { id: 12, image: doc12, name: "Dr. Pradeep Malviya", specialization: "Hematologist", experience: "25+ Years", status: "Available" },
];

const departments = [
  { name: "Cardiology", color: "from-red-500 to-pink-500" },
  { name: "Neurology", color: "from-purple-500 to-indigo-500" },
  { name: "Orthopedics", color: "from-yellow-500 to-orange-500" },
  { name: "Pediatrics", color: "from-green-400 to-emerald-500" },
  { name: "Dermatology", color: "from-pink-400 to-rose-500" },
  { name: "ENT", color: "from-blue-400 to-cyan-500" },
];

const Doctors = () => {
  const [showForm, setShowForm] = useState(false);
  const [depIndex, setDepIndex] = useState(0);

  const [form, setForm] = useState({
    name: "",
    age: "",
    city: "",
    email: "",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setDepIndex((prev) => (prev + 1) % departments.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:3000/Appointment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    alert("Appointment Booked Successfully");

    setShowForm(false);
    setForm({ name: "", age: "", city: "", email: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 py-12 px-6">

      {/* HERO */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-blue-700">
          Meet Our Expert Doctors
        </h1>
        <p className="text-gray-600 mt-3 text-lg">
          Trusted specialists providing world-class care
        </p>
      </div>

      {/* DOCTORS GRID */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border"
          >
            <img
              src={doctor.image}
              className="w-full h-72 object-cover hover:scale-110 transition"
            />

            <div className="p-5 text-center">
              <h2 className="text-xl font-bold">{doctor.name}</h2>

              <p className="text-blue-600 font-semibold">
                {doctor.specialization}
              </p>

              <p className="text-gray-500 text-sm mt-2">
                Experience: {doctor.experience}
              </p>

              <span
                className={`inline-block mt-3 px-4 py-1 rounded-full text-white text-sm ${
                  doctor.status === "Available"
                    ? "bg-green-500"
                    : "bg-red-500"
                }`}
              >
                {doctor.status}
              </span>

              <button
                onClick={() => setShowForm(true)}
                className="mt-5 w-full bg-blue-600 text-white py-2 rounded-xl"
              >
                📅 Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DEPARTMENTS SLIDER */}
      <div className="mt-20 py-14">
        <h2 className="text-center text-4xl font-extrabold text-blue-700 mb-10">
          🏥 Our Departments
        </h2>

        <div className="relative overflow-hidden max-w-4xl mx-auto">

          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${depIndex * 100}%)` }}
          >
            {departments.map((dep, i) => (
              <div key={i} className="min-w-full flex justify-center">

                <div className={`w-[340px] p-10 rounded-2xl shadow-xl text-center text-white bg-gradient-to-r ${dep.color}`}>
                  <h3 className="text-2xl font-bold">{dep.name}</h3>

                  <button className="mt-6 bg-white text-black px-4 py-2 rounded-full font-semibold">
                    Explore
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* CONTROLS */}
        <div className="flex justify-center gap-4 mt-6">

          <button
            onClick={() =>
              setDepIndex((depIndex - 1 + departments.length) % departments.length)
            }
            className="bg-blue-600 text-white px-5 py-2 rounded-full"
          >
            ❮ Prev
          </button>

          <button
            onClick={() =>
              setDepIndex((depIndex + 1) % departments.length)
            }
            className="bg-blue-600 text-white px-5 py-2 rounded-full"
          >
            Next ❯
          </button>

        </div>
      </div>

      {/* POPUP FORM */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

          <div className="bg-white p-8 rounded-2xl w-[420px]">

            <h2 className="text-2xl font-bold mb-5 text-center text-blue-700">
              Book Appointment
            </h2>

            <form onSubmit={handleSubmit}>

              <input name="name" placeholder="Name" onChange={handleChange}
                className="w-full border p-3 mb-3 rounded-lg" />

              <input name="age" placeholder="Age" onChange={handleChange}
                className="w-full border p-3 mb-3 rounded-lg" />

              <input name="city" placeholder="City" onChange={handleChange}
                className="w-full border p-3 mb-3 rounded-lg" />

              <input name="email" placeholder="Email" onChange={handleChange}
                className="w-full border p-3 mb-4 rounded-lg" />

              <button className="w-full bg-green-600 text-white py-3 rounded-xl">
                Submit
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="w-full mt-3 bg-red-500 text-white py-3 rounded-xl"
              >
                Cancel
              </button>

            </form>

          </div>
        </div>
      )}

      {/* ⭐ FINAL FOOTER (LAST DIV - FIXED) */}
      <div className="mt-16 text-center bg-blue-50 py-6 rounded-xl shadow-md">
        <p className="text-gray-700 font-medium">
          If any queries kindly mail us on
        </p>
        <p className="text-blue-600 font-bold">
          www.Clinicarehospital08@gmail.com
        </p>
      </div>

    </div>
  );
};

export default Doctors;