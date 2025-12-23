import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-4xl bg-white rounded-2xl shadow-lg p-10">
        <h2 className="text-3xl font-bold text-gray-800 text-center">
          About Us
        </h2>

        <p className="mt-6 text-gray-600 leading-relaxed text-center">
          We are passionate about building clean, modern, and scalable web
          applications that help businesses grow and users enjoy seamless
          digital experiences.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          <div className="text-center p-6 rounded-xl bg-gray-50">
            <h3 className="text-xl font-semibold text-gray-800">Our Mission</h3>
            <p className="mt-3 text-sm text-gray-600">
              To deliver high-quality solutions that are simple, fast, and
              reliable.
            </p>
          </div>

          <div className="text-center p-6 rounded-xl bg-gray-50">
            <h3 className="text-xl font-semibold text-gray-800">Our Vision</h3>
            <p className="mt-3 text-sm text-gray-600">
              To become a trusted technology partner for businesses worldwide.
            </p>
          </div>

          <div className="text-center p-6 rounded-xl bg-gray-50">
            <h3 className="text-xl font-semibold text-gray-800">Our Values</h3>
            <p className="mt-3 text-sm text-gray-600">
              Quality, transparency, and continuous improvement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
