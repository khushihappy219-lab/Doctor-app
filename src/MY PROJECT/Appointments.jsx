import React, { useEffect, useState } from "react";

const Appointment = () => {
  const [appointments, setAppointments] = useState([]);

  // Fetch data from JSON Server
  const getAppointments = async () => {
    try {
      const res = await fetch("http://localhost:3000/Appointment");
      const data = await res.json();
      setAppointments(data);
    } catch (error) {
      console.log("Error fetching appointments:", error);
    }
  };

  useEffect(() => {
    getAppointments();
  }, []);

  // Delete appointment
  const deleteAppointment = async (id) => {
    await fetch(`http://localhost:3000/Appointment/${id}`, {
      method: "DELETE",
    });

    alert("Appointment Deleted");

    // refresh list
    getAppointments();
  };

  return (
    <div className="min-h-screen bg-blue-400 p-6">
      <h1 className="text-3xl font-bold text-center text-white mb-8 font-serif ">
        📅 Appointments
      </h1>

      {appointments.length === 0 ? (
        <p className="text-center text-gray-500">
          No Appointments Found
        </p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {appointments.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow-lg rounded-lg p-5"
            >
             Patient's Name: <h2 className="text-xl font-bold text-gray-800">
                {item.name}
              </h2>

              <p className="text-gray-600">Age: {item.age}</p>
              <p className="text-gray-600">City: {item.city}</p>
              <p className="text-gray-600">Email: {item.email}</p>

              <button
                onClick={() => deleteAppointment(item.id)}
                className="mt-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
              >
                ❌ Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Appointment;