import React, { useEffect, useState } from "react";
import PriceCard from "./PriceCard";

const Home = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
  const interval = setInterval(() => {
    console.log("Hello every 1 second");
  }, 1000);

  return () => {
    clearInterval(interval);
  };
}, []);




  return (
    <div className="flex flex-col items-center justify-center gap-6">
      <h1 className="text-4xl mt-10 font-bold">{count}</h1>
      <button
      onClick={() => setCount(count + 1)}
      className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 active:scale-95 transition-all duration-200">
        Add + 1
      </button>

      <div className="flex flex-wrap gap-4">
        <PriceCard price="10" name="Basic" />
        <PriceCard price="20" name="Pro" />
        <PriceCard price="30" name="Enterprise" />
      </div>
    </div>
  );
};

export default Home;
