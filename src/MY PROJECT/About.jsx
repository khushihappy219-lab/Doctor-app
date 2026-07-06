import React, { useState, useEffect } from "react";
import "./Tailwind.css";

import nurses from "../assets/Galleryimg1.jpg";
import reception from "../assets/Galleryimg2.jpg";
import ward from "../assets/Galleryimg3.jpg";
import cabin from "../assets/Galleryimg4.jpg";

const About = () => {
  const images = [nurses, reception, ward, cabin];

  const [current, setCurrent] = useState(0);

  // Auto Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* About Section */}
      <div className="bg-blue-400 py-10 px-8">
        <h1 className="text-5xl text-white text-center font-extrabold">
          About Us
        </h1>

        <h2 className="text-center text-xl font-bold mt-3">
          About Clinicare Multispeciality Hospital
        </h2>

        <p className="mt-5 text-center text-white max-w-5xl mx-auto">
          Clinicare Multispeciality Hospital, Bhopal, is a state-of-the-art
          healthcare center offering advanced medical services across multiple
          specialties. With expert doctors, modern technology, and compassionate
          care, we ensure accurate diagnosis, effective treatment, and patient
          comfort. Clinicare is committed to delivering world-class healthcare
          tailored to the needs of every individual and family.
        </p>
      </div>

      {/* Gallery Slider */}
      <div className="bg-gray-100 py-10">
        <h1 className="text-4xl font-bold text-center mb-8">
          Gallery of Our Hospital
        </h1>

        <div className="relative w-[90%] mx-auto overflow-hidden rounded-xl shadow-xl">

          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${current * 100}%)`,
            }}
          >
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Hospital ${index + 1}`}
                className="w-full h-[500px] object-cover flex-shrink-0"
              />
            ))}
          </div>

          {/* Previous */}
          <button
            onClick={() =>
              setCurrent((current - 1 + images.length) % images.length)
            }
            className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/50 hover:bg-black text-white text-3xl px-4 py-2 rounded-full"
          >
            ❮
          </button>

          {/* Next */}
          <button
            onClick={() =>
              setCurrent((current + 1) % images.length)
            }
            className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/50 hover:bg-black text-white text-3xl px-4 py-2 rounded-full"
          >
            ❯
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-6 gap-3">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-4 h-4 rounded-full ${
                current === index ? "bg-blue-600" : "bg-gray-400"
              }`}
            ></button>
          ))}
        </div>
      </div>

      {/* Google Map */}
      <div className="bg-white py-10 px-5">
        <h1 className="text-3xl font-bold text-center mb-6">
          Visit Our Hospital
        </h1>

        <iframe
          title="Hospital Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d234643.28012529452!2d77.25272219904583!3d23.232122216533117!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c437cc7a7bdb1%3A0x4d61a25245ea169f!2sMedicare%20Hospital%2C%20Lalita%20Nagar%2C%20near%20D-%20Mart%20Kolar%20Road%20Bhopal!5e0!3m2!1sen!2sin!4v1782713844610!5m2!1sen!2sin"
          className="w-full h-50 rounded-xl shadow-lg"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
        ></iframe>

        <h2 className="text-xl font-semibold mt-5 text-center">
          Address: Clinicare Hospital, Lalita Nagar, Near D-Mart,
          Nayapura, Kolar Road, Bhopal (M.P.) - 462042
        </h2>
      </div>

      {/* Footer */}
      <footer className="bg-blue-500 text-white py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 px-6">

          <div>
            <h3 className="font-bold text-lg mb-3">Our Departments</h3>
            <p>Neurology</p>
            <p>Orthopedics</p>
            <p>Urology</p>
            <p>Cardiology</p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-3">Useful Links</h3>
            <p>Privacy Policy</p>
            <p>Terms & Conditions</p>
            <p>Contact Us</p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-3">Support</h3>
            <p>Help Center</p>
            <p>Cancellation</p>
            <p>Refund Status</p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-3">Follow Us</h3>
            <p>Instagram</p>
            <p>LinkedIn</p>
            <p>Twitter</p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-3">Payment</h3>
            <p>UPI</p>
            <p>Cash</p>
            <p>Debit/Credit Card</p>
          </div>

        </div>

        <p className="text-center mt-8 border-t border-white pt-4">
          © 2026 Clinicare Multispeciality Hospital. All Rights Reserved.
        </p>
      </footer>
    </>
  );
};

export default About;