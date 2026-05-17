import React from 'react';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#f4fbf7] text-gray-800 font-sans select-none border-t border-gray-200">
      <div className="max-w-[80%] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
        <div className="space-y-4">
          <h3 className="text-[#06a957] font-bold text-[18px] uppercase tracking-wide">
            CONNECT WITH US
          </h3>
          <ul className="space-y-3 text-[14px] sm:text-[15px] font-medium text-gray-700">
            <li className="flex items-center space-x-3 group">
              <Mail className="w-5 h-5 text-[#06a957] shrink-0" />
              <a href="mailto:contact@deendayaljanavasyojna.org" className="hover:text-[#06a957] transition-colors break-all">
                contact@deendayaljanavasyojna.org
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-[#06a957] shrink-0" />
              <a href="tel:+918920816733" className="hover:text-[#06a957] transition-colors">
                +91 8920816733
              </a>
            </li>
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-[#06a957] shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                1116/17/29/30 11th Floor Tower A Spaze IT Park Sohna Road Sector - 49 Gurugram
              </span>
            </li>
          </ul>
        </div>
        <div className="space-y-4 md:pl-4">
          <h3 className="text-[#06a957] font-bold text-[18px] uppercase tracking-wide">
            Quick Link
          </h3>
          <ul className="space-y-3 text-[14px] sm:text-[15px] font-medium text-gray-700">
            <li><a href="#closed" className="hover:text-[#06a957] transition-colors">Closed Projects</a></li>
            <li><a href="#ongoing" className="hover:text-[#06a957] transition-colors">Ongoing Projects</a></li>
            <li><a href="#refund" className="hover:text-[#06a957] transition-colors">Refund Policy</a></li>
            <li><a href="#privacy" className="hover:text-[#06a957] transition-colors">Privacy Policy</a></li>
            <li><a href="#terms" className="hover:text-[#06a957] transition-colors">Terms & Conditions</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-[#06a957] font-bold text-[18px] tracking-wide">
            DAA Home Palm Drive
          </h3>
          <div className="w-full h-[180px] rounded-lg overflow-hidden border border-gray-300 relative bg-gray-200 shadow-sm group">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d895153.8722046355!2d75.51725863660938!3d28.78836147772033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b397736c49b%3A0x7417a0f1a3dd51c1!2sDWARKA%20SECTOR%2016B%20DDA%20MIG%20APPARTMENT!5e0!3m2!1sen!2sin!4v1778987060108!5m2!1sen!2sin"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="DAA Home Palm Drive Location Map"
            />
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-[#06a957] font-bold text-[18px] tracking-wide">
            Vasa Avenue
          </h3>
          <div className="w-full h-[180px] rounded-lg overflow-hidden border border-gray-300 relative bg-gray-200 shadow-sm group">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d895153.8722046355!2d75.51725863660938!3d28.78836147772033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b397736c49b%3A0x7417a0f1a3dd51c1!2sDWARKA%20SECTOR%2016B%20DDA%20MIG%20APPARTMENT!5e0!3m2!1sen!2sin!4v1778987060108!5m2!1sen!2sin"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vasa Avenue Location Map"
            />
          </div>
        </div>

      </div>
      <div className="w-full bg-[#06a957] text-white text-center py-4 text-[12px] sm:text-[13px] font-semibold tracking-wide px-4">
        Copyright © 2026 Deen Dayal Jan Awas Yojna | Powered by Deen Dayal Jan Awas Yojna
      </div>

    </footer>
  );
}