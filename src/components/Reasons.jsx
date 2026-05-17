import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Reasons() {
  const pointsLeft = [
    {
      title: "Leveraging Private Sector Expertise : ",
      description: "The PPP model allows the government to leverage the expertise, resources, and efficiency of the private sector in implementing the housing project. This collaboration ensures that the project is executed effectively and efficiently."
    },
    {
      title: "Cost Efficiency : ",
      description: "By partnering with private developers, the government can reduce the financial burden on itself. Private developers often bring in capital investment, innovative technologies, and cost-effective construction methods, leading to cost savings for the government."
    },
    {
      title: "Accelerated Project Delivery : ",
      description: "The involvement of private developers can expedite the pace of project delivery. Private entities are often more agile and responsive, leading to quicker implementation of housing projects compared to solely government-led initiatives."
    },
    {
      title: "Risk Sharing : ",
      description: "Sharing the risks between the public and private sectors is a key advantage of the PPP model. Private developers assume certain risks associated with the project, such as construction delays or market fluctuations, thereby mitigating the burden on the government."
    }
  ];

  const pointsRight = [
    {
      title: "Quality Assurance : ",
      description: "Private developers are incentivized to maintain high-quality standards in order to attract buyers and tenants. This ensures that the housing units developed under DDJAY meet prescribed quality benchmarks, benefiting the residents."
    },
    {
      title: "Innovation and Creativity : ",
      description: "PPP arrangements encourage innovation and creativity in project design, financing, and management. Private developers may introduce new technologies, design concepts, or financing mechanisms that enhance the overall effectiveness of the housing project."
    },
    {
      title: "Capacity Building : ",
      description: "Collaborating with private developers provides an opportunity for capacity building within the government agencies involved in housing development. The government can learn from the expertise and practices of private partners, strengthening its own capabilities in urban development."
    },
    {
      title: "Sustainable Development: ",
      description: "PPP models often emphasize sustainability and environmental considerations, leading to the development of eco-friendly and energy-efficient real estate projects that align with long-term development goals."
    }
  ];

  return (
    <div className="w-full max-w-[80%] mx-auto px-6 py-16 font-sans select-none bg-white">
      
      {/* Updated Main Heading according to the new image */}
      <h2 className="text-center text-[#06a957] text-[24px] sm:text-[32px] font-semibold mb-14 tracking-tight max-w-5xl mx-auto leading-tight">
        The Government Of Haryana Applies The Public-Private Partnership (PPP) Model In Deen Dayal Jan Awas Yojna (DDJAY) For Several Reasons:
      </h2>

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-8 items-start">
        
        {/* Left Grid Side */}
        <div className="space-y-8">
          {pointsLeft.map((point, index) => (
            <div key={index} className="flex items-start space-x-3 group">
              <div className="shrink-0 mt-1 flex items-center justify-center w-[14px] h-[14px] rounded-full border border-[#06a957] bg-[#06a957] transition-all duration-200">
                <ArrowRight className="w-3 h-3 text-white transition-colors duration-200" />
              </div>
              <p className="text-[#111827] text-[12px] sm:text-[13px] leading-[1.6] font-medium">
                <span className="font-bold text-gray-900">{point.title}</span>
                <span className="text-gray-900">{point.description}</span>
              </p>
            </div>
          ))}
        </div>

        {/* Right Grid Side */}
        <div className="space-y-8">
          {pointsRight.map((point, index) => (
            <div key={index} className="flex items-start space-x-3 group">
              <div className="shrink-0 mt-1 flex items-center justify-center w-[14px] h-[14px] rounded-full border border-[#06a957] bg-[#06a957] transition-all duration-200">
                <ArrowRight className="w-3 h-3 text-white transition-colors duration-200" />
              </div>
              <p className="text-[#111827] text-[12px] sm:text-[13px] leading-[1.6] font-medium">
                <span className="font-bold text-gray-900">{point.title}</span>
                <span className="text-gray-900">{point.description}</span>
              </p>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}