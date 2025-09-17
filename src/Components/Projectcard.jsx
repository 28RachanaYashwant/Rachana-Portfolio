import React, { useState } from "react";

const Projectcard = ({ title, main, details, imgSrc }) => {
  const [showInfo, setShowInfo] = useState(false);

  const toggleInfo = () => {
    setShowInfo(!showInfo);
  };

  return (
    <div className="p-3 md:p-6 flex flex-col w-80 bg-[#0c0e19] shadow-xl shadow-slate-900 rounded-2xl transition-all duration-300">
      <img className="p-4" src={imgSrc} alt={title} />
      <h3 className="px-4 text-xl md:text-2xl font-bold leading-normal text-white">
        {title}
      </h3>
      <p className="px-4 text-sm md:text-md leading-tight py-2 text-gray-300">{main}</p>

      <div className="mt-2 p-2 md:p-4 flex justify-center">
        <button
          onClick={toggleInfo}
          className="text-white py-2 px-4 text-sm md:text-lg hover:opacity-45
          duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]"
        >
          {showInfo ? "Hide Info" : "Information"}
        </button>
      </div>

      {showInfo && (
        <div className="px-4 py-2 text-gray-400 text-sm transition-all duration-300">
          {details}
        </div>
      )}
    </div>
  );
};

export default Projectcard;
