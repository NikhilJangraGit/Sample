import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Benefits() {
  const benefitsLeft = [
    {
      text: "Strategic Connectivity to NH-44 & SH-20: Direct access to Delhi, Panipat, Ambala, Chandigarh.",
    },
    {
      text: "8 km from Sonipat Junction Railway Station: Easy rail links for daily travel.",
    },
    {
      text: "Upcoming Metro Connectivity: Proposed metro corridor to improve transport options.",
    },
    {
      text: "Near O.P. Jindal Global University: Top-ranked private university nearby 18 km 15 mins drive",
    }
  ];

  const benefitsRight = [
    {
      text: "Proximity to KMP Expressway & Kundli Industrial Hub: Boosts job and business opportunities. 9 km 10 mins drive",
    },
    {
      text: "World-Class Healthcare Facilities: Tulip, Cygnus, and Sarvodaya Hospitals are nearby. ",
    },
    {
      text: "Top Schools Nearby: GD Goenka, DPS, Rishikul Vidyapeeth within a short drive. ",
    },
    {
      text: "Shopping & Entertainment Hubs: Easy access to malls, stores, and recreational centers.",
    }
  ];

  return (
    <div className="w-full max-w-[75%] mx-auto px-6 py-10 font-sans select-none bg-white">
      <h2 className="text-center text-[#06a957] text-[28px] sm:text-[32px] font-semibold mb-10 ">
        Deen Dayal Jan Awas Yojna Plot Benefits
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6 items-start">
        <div className="space-y-6">
          {benefitsLeft.map((benefit, idx) => (
            <div key={idx} className="flex items-start space-x-3 group">
              <ArrowRight className="w-5 h-5 text-[#06a957] shrink-0 mt-1 transform group-hover:translate-x-1 transition-transform duration-200" />
              <p className="text-[#111827] text-[12px] sm:text-[14px] leading-[1.6] font-medium">
                <span className=" text-gray-900">{benefit.text}</span>
              </p>
            </div>
          ))}
        </div>
        <div className="space-y-6">
          {benefitsRight.map((benefit, idx) => (
            <div key={idx} className="flex items-start space-x-3 group">
              <ArrowRight className="w-5 h-5 text-[#06a957] shrink-0 mt-1 transform group-hover:translate-x-1 transition-transform duration-200" />
              <p className="text-[#111827] text-[12px] sm:text-[14px] leading-[1.6] font-medium">
                <span className=" text-gray-900">{benefit.text}</span>
              </p>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}