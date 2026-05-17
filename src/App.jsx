import React from 'react'
import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import logo from './assets/DDLOGOsample.jpg'
import Timer from './components/Timer'
import CenterBanner from './components/CenterBanner';
import ClosedProjects from './components/ClosedProjects';
import RegistrationBanner from './components/RegistrationBanner';
import Benefits from './components/Benifits';
import WhyApply from './components/WhyApply';
import Reasons from './components/Reasons';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
function InfoBox({ children }) {
  return (
    <div className="bg-[#f5fbf0] border border-gray-500 rounded-md p-5 text-[13px] font-semibold">
      {children}
    </div>
  );
}

function ListItem({ title }) {
  return (
    <div className="flex items-start gap-3 mb-4">
      <span className="text-[#06a957] text-sm font-bold">
        <svg aria-hidden='true' className="e-font-icon-svg e-fas-check-double" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M505 174.8l-39.6-39.6c-9.4-9.4-24.6-9.4-33.9 0L192 374.7 80.6 263.2c-9.4-9.4-24.6-9.4-33.9 0L7 302.9c-9.4 9.4-9.4 24.6 0 34L175 505c9.4 9.4 24.6 9.4 33.9 0l296-296.2c9.4-9.5 9.4-24.7.1-34zm-324.3 106c6.2 6.3 16.4 6.3 22.6 0l208-208.2c6.2-6.3 6.2-16.4 0-22.6L366.1 4.7c-6.2-6.3-16.4-6.3-22.6 0L192 156.2l-55.4-55.5c-6.2-6.3-16.4-6.3-22.6 0L68.7 146c-6.2 6.3-6.2 16.4 0 22.6l112 112.2z"></path></svg>
      </span>
      
      <p>
        {title}
        <span className="text-red-600 font-bold animate-pulse 1s"> →CLICK HERE</span>
      </p>
    </div>
  );
}
const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <section className="w-full relative select-none font-sans bg-white shadow-sm">
      <div>
        <div className="flex items-center h-[68px] md:h-[101px]">
          <div className="w-[90px] md:w-[120px] h-full bg-white flex items-center justify-center p-2 shrink-0">
            <img
              src={logo}
              alt="Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col flex-1 h-full overflow-hidden">
            <div className="h-[30px] md:h-[35px] flex items-center bg-gray-50 border-b border-gray-100">
              <marquee
                behavior="scroll"
                direction="left"
                className="text-[12px] md:text-[14px] font-semibold text-gray-700"
              >
                !!!! * LAST DATE OF APPLICATION <b className="text-[#06a957]">22-May-2026</b>* UNIT ALLOTMENT DATE <b className="text-[#06a957]">23-May-2026</b> Unit Confirmation by Email ** IMPORTANT NOTE :- REGISTRATION AMOUNT IS REFUNDABLE FOR APPLICANTS WHO ARE NOT SUCCESSFUL
              </marquee>
            </div>
            <div className="flex-1 bg-[#06a957] flex items-center justify-between px-4 md:px-0">
              <div className="hidden md:flex flex-1 items-center justify-center gap-6 lg:gap-8 text-white font-semibold text-[14px]">
                <a href="#home" className="hover:text-gray-200 transition-colors">Home</a>
                <a href="#about" className="hover:text-gray-200 transition-colors">About Us</a>
                <a href="#project" className="hover:text-gray-200 transition-colors">Project</a>
                <a href="#closed" className="hover:text-gray-200 transition-colors">Closed Projects</a>
                <a href="#policy" className="hover:text-gray-200 transition-colors">Policy</a>
                <a href="#refund" className="hover:text-gray-200 transition-colors">Refund Policy</a>
                <a href="#contact" className="hover:text-gray-200 transition-colors">Contact Us</a>
              </div>
              <div className="hidden md:flex w-[200px] lg:w-[230px] items-center justify-center text-white font-semibold text-[16px]  h-full">
                +91 8920816733
              </div>
              <div className="flex md:hidden w-full justify-end">
                <button 
                  onClick={() => setIsOpen(!isOpen)} 
                  className="text-white focus:outline-none p-1 hover:bg-black/10 rounded transition-colors"
                >
                  {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>

            </div>
          </div>
        </div>
        <div 
          className={`md:hidden absolute w-full left-0 bg-[#06a957] text-white font-semibold text-[15px] transition-all duration-300 ease-in-out z-50 shadow-lg ${
            isOpen ? "max-h-[400px] opacity-100 border-t border-white/10" : "max-h-0 opacity-0 pointer-events-none overflow-hidden"
          }`}
        >
          <div className="flex flex-col py-3 px-6 space-y-3.5">
            <a href="#home" onClick={() => setIsOpen(false)} className="py-1 border-b border-white/5 active:text-gray-200">Home</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="py-1 border-b border-white/5 active:text-gray-200">About Us</a>
            <a href="#project" onClick={() => setIsOpen(false)} className="py-1 border-b border-white/5 active:text-gray-200">Project</a>
            <a href="#closed" onClick={() => setIsOpen(false)} className="py-1 border-b border-white/5 active:text-gray-200">Closed Projects</a>
            <a href="#policy" onClick={() => setIsOpen(false)} className="py-1 border-b border-white/5 active:text-gray-200">Policy</a>
            <a href="#refund" onClick={() => setIsOpen(false)} className="py-1 border-b border-white/5 active:text-gray-200">Refund Policy</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="py-1 border-b border-white/5 active:text-gray-200">Contact Us</a>
            
            {/* Phone option inside mobile menu */}
            <div className="pt-2 flex items-center space-x-2 text-[16px] text-yellow-300 font-bold">
              <Phone className="w-4 h-4" />
              <a href="tel:+918920816733">+91 8920816733</a>
            </div>
          </div>
        </div>

      </div>
    </section>
     <section className="w-full bg-white select-none">
  <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr_300px] xl:grid-cols-[330px_1fr_330px] gap-6 px-4 md:px-6 py-6 max-w-[100%] mx-auto">
    <div className="space-y-5 order-2 lg:order-1">
      <div className="bg-[#06a957] text-md text-white text-center font-bold py-3 rounded-md shadow-sm">
        REGISTRATION OPEN
      </div>

      <Timer />

      <div className="bg-[#06a957] text-md text-white text-center font-bold py-3 rounded-md shadow-sm">
        ONGOING PROJECTS
      </div>

      <InfoBox>
        Pay Just 49,000/- For Registration
      </InfoBox>

      <InfoBox>
        <ListItem title="VASA AVENUE SECTOR 50, BAHADURGARH" />
        <ListItem title="PROJECT DETAILS" />
      </InfoBox>

      <InfoBox>
        <ListItem title="DAA HOME PALM DRIVE, SECTOR 7, INDRI" />
        <ListItem title="PROJECT DETAILS" />
      </InfoBox>
    </div>
    <div className="w-full order-2 overflow-hidden flex items-start justify-center">
      <div className="w-full h-full min-h-[250px] md:min-h-[400px] lg:min-h-full">
        <CenterBanner />
      </div>
    </div>
    <div className="space-y-5 order-3">
      <div className="bg-[#06a957] text-sm text-white text-center font-bold py-3 rounded-md shadow-sm">
        DOWNLOAD SECTION <br />
        DAA HOME PALM DRIVE
      </div>

      <InfoBox>
        <ListItem title="INDRI MASTER PLAN 2031" />
        <ListItem title="PROJECT BROCHURE" />
        <ListItem title="RERA CERTIFICATE" />
        <ListItem title="PROJECT LAYOUT" />
      </InfoBox>

      <div className="bg-[#06a957] text-sm text-white text-center font-bold py-3 rounded-md shadow-sm">
        DOWNLOAD SECTION <br />
        VASA AVENUE SECTOR 50, BAHADURGARH
      </div>

      <InfoBox>
        <ListItem title="LAYOUT PLAN" />
        <ListItem title="PAYMENT PLAN" />
        <ListItem title="PROJECT LICENSE" />
        <ListItem title="RERA CERTIFICATE" />
        <ListItem title="BANKING DETAILS" />
      </InfoBox>

      <div className="bg-[#06a957] text-sm text-white text-center font-bold py-3 rounded-md shadow-sm">
        UPCOMING PROJECT
      </div>

      <InfoBox>
        <ListItem title="DAA DIVINE RESIDENCY SECTOR 3 BERI, JHAJJAR" />
      </InfoBox>
    </div>

  </div>
</section>
      <ClosedProjects />
      <RegistrationBanner />
      <Benefits />
        <div className="w-full max-w-[75%] mx-auto px-6 py-5 font-sans select-none bg-white">
      <h2 className="text-center text-[rgb(6,169,87)] font-sans text-[28px] sm:text-[32px] font-semibold mb-10 ">
        Deen Dayal Jan Awas Yojna Plots Overview
      </h2>
      <p className="text-justify font-semibold text-sm">Deen Dayal Jan Awas Yojna, an affordable housing scheme of state Government of Haryana has been launched by Prime Minister Narendra Modi on 1st November on Haryana Golden Jubilee Day. Investing in Deen Dayal Jan Awas Yojana (DDJAY) plots is a smart and secure decision that promises high returns with low risk. These fully developed properties come with attractive amenities, and the DDJAY policy of the Haryana government allows for separate registration and an easy process for building additional floors. All of these features make DDJAY plots a valuable residential asset for comfortable living, a relaxing holiday destination, or a profitable source of income if you decide to build additional floors to sell or rent.</p>
      </div>
      <WhyApply />
      <Reasons />
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App