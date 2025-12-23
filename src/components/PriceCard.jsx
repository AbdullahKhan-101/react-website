import React from "react";

const PriceCard = ({price, name}) => {

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm text-center">
        <h2 className="text-2xl font-bold text-gray-800">{name} Plan</h2>
        <p className="text-gray-500 mt-2">Perfect for professionals</p>

        <div className="my-6">
          <span className="text-4xl font-extrabold text-gray-800">$ {price} </span>
          <span className="text-gray-500">/month</span>
        </div>

        <ul className="space-y-3 text-gray-600 text-sm">
          <li>✔ Unlimited Projects</li>
          <li>✔ 24/7 Support</li>
          <li>✔ Advanced Analytics</li>
        </ul>

        <button className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default PriceCard;
