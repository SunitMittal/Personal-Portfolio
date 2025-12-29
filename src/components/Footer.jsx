import React from "react";
import { FaTwitter, FaLinkedin } from "react-icons/fa";

const menuItems = [
  { id: "about", name: "About" },
  { id: "skills", name: "Skills" },
  { id: "experience", name: "Experience" },
  { id: "work", name: "Projects" },
];

const socialHandles = [
  {
    icon: <FaTwitter />,
    link: "https://x.com/Sunit_09",
  },
  {
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com/in/sunitmittal/",
  },
];

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="container mx-auto text-center">
        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-purple-500 text-sm sm:text-base my-1 cursor-pointer"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Handles */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {socialHandles.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-purple-500 transition-transform transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright Text */}
        <p className="text-sm text-gray-400 mt-6">
          © 2025 Sunit Mittal. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
