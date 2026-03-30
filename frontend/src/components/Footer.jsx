import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="mt-5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between px-6 sm:px-10 md:px-14 py-6 gap-6">
        {/* Logo */}
        <div className="flex items-center">
          <img src={assets.logo} alt="Logo" className="w-32 object-contain" />
        </div>

        {/* Contact Info */}
        <div className="text-center sm:text-right">
          <p className="text-sm font-medium text-gray-700">Get In Touch</p>

          <div className="mt-2 text-sm text-gray-600 leading-6">
            <p>+91 1448425510</p>
            <p>appointment@gt.com</p>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-xs text-gray-500 py-3 border-t">
        © {new Date().getFullYear()} All rights reserved
      </div>
    </footer>
  );
};

export default Footer;
