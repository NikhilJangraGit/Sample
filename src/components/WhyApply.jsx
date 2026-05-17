import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function WhyApply() {
  const pointsLeft = [
    {
      title: "Secure investment with low risk : ",
      description: "DDJAY plots are government-backed, so you can be sure that your investment is secure. The government also provides a number of incentives to developers, which helps to keep prices low."
    },
    {
      title: "Attractive amenities : ",
      description: "DDJAY plots are located in well-developed areas with access to a variety of amenities, such as schools, hospitals, parks, and shopping malls. This makes them a great place to live, work, or raise a family."
    },
    {
      title: "Easy process for building additional floors : ",
      description: "The DDJAY policy allows for separate registration of each floor, which makes it easy to build additional floors if you need more space. This can be a great way to increase the value of your investment."
    },
    {
      title: "Potential for high returns : ",
      description: "The real estate market in Haryana is growing rapidly, so there is a good chance that your DDJAY plot will appreciate in value over time. This means that you could potentially make a significant profit if you decide to sell your plot in the future"
    },
    {
      title: "Affordable prices : ",
      description: "DDJAY plots are priced very affordably, making them a great option for first-time homebuyers or investors."
    }
  ];

  const pointsRight = [
    {
      title: "Flexible payment options : ",
      description: "The Haryana government offers a variety of flexible payment options for DDJAY plots, which makes it easy to finance your purchase."
    },
    {
      title: "Government subsidies : ",
      description: "The Haryana government also offers a number of subsidies for DDJAY plots, which can help to reduce the cost of your purchase."
    },
    {
      title: "Good resale value : ",
      description: "DDJAY plots are in high demand, so you can be sure that you will be able to sell your plot for a good price if you decide to do so in the future."
    },
    {
      title: "Peace of mind : ",
      description: "Investing in DDJAY plots gives you peace of mind knowing that you are investing in a government-backed project. This means that your investment is secure and that you will be able to enjoy the benefits of your investment for years to come."
    },
    {
      title: "Opportunity to build your dream home : ",
      description: "DDJAY plots give you the opportunity to build your dream home. You can choose the size of your home, the design, and the amenities. This means that you can create a home that is perfect for you and your family."
    }
  ];

  return (
    <div className="w-full max-w-[80%] mx-auto px-6 py-8 font-sans select-none bg-white">

      <h2 className="text-center text-[#06a957] text-[28px] sm:text-[32px] font-semibold mb-14 tracking-tight">
        Why Apply For Deen Dayal Jan Awas Yojna Plots
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-8 items-start">
        <div className="space-y-8">
          {pointsLeft.map((point, index) => (
            <div key={index} className="flex items-start space-x-2 group">
              <div className="shrink-0 mt-1 flex items-center justify-center w-[14px] h-[14px] rounded-full border border-[#06a957] bg-[#06a957] transition-all duration-200">
                <ArrowRight className="w-2 h-2 text-[#06a957] text-white transition-colors duration-200" />
              </div>
              <p className="text-[#111827] text-[13px] leading-[1.6] font-medium">
                <span className="font-bold text-gray-900">{point.title}</span>
                <span className="text-gray-900">{point.description}</span>
              </p>
            </div>
          ))}
        </div>
        <div className="space-y-8">
          {pointsRight.map((point, index) => (
            <div key={index} className="flex items-start space-x-2 group">
              {/* Custom Styled Matching Arrow Container */}
              <div className="shrink-0 mt-1 flex items-center justify-center w-[14px] h-[14px] rounded-full border border-[#06a957] bg-[#06a957] transition-all duration-200">
                <ArrowRight className="w-2 h-2 text-[#06a957] text-white transition-colors duration-200" />
              </div>
              <p className="text-[#111827] text-[13px] leading-[1.6] font-medium">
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