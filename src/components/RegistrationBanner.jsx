import React from 'react';

export default function RegistrationBanner() {
  return (
    <div className="w-full bg-[#64748b]/90 pb-4 relative font-sans select-none">
      <div className="w-full bg-[#06a957] text-white text-center py-2 text-[14px] sm:text-[24px] font-bold ">
        Registration is Open for DDJAY Plots
      </div>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-3 mt-8 text-center text-white">
        <div className="flex flex-col items-center space-y-3">
          <h3 className="text-[10px] sm:text-[20px] font-bold ">
            DAA Home Palm Drive
          </h3>
          <p className="text-[10px] sm:text-[16px] text-gray-200 font-medium">
            Sector 7, Indri, Karnal
          </p>
          <button className="mt-2 bg-[#06a957] hover:bg-[#05924c] text-white font-bold px-6 py-3 rounded-md text-[14px] uppercase  shadow-md active:scale-95 transition-all">
            Registration Open
          </button>
        </div>
        <div className="flex flex-col items-center space-y-3">
          <h3 className="text-[10px] sm:text-[20px] font-bold ">
            Vasa Avenue
          </h3>
          <p className="text-[10px] sm:text-[16px] text-gray-200 font-medium">
            Sector 50, Bahadurgarh
          </p>
          <button className="mt-2 bg-[#06a957] hover:bg-[#05924c] text-white font-bold px-5 py-3 rounded-md text-[14px] uppercase tracking-wider shadow-md active:scale-95 transition-all">
            Registration Open
          </button>
          <a 
          href="#details" 
          className="text-black font-bold text-[14px] underline hover:text-gray-800 transition-colors"
        >
          Project Details
        </a>
        </div>

      </div>

    </div>
  );
}