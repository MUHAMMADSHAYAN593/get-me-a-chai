import React from "react";
import { Github, Twitter, Instagram, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-blue-950 text-white py-5 border-t border-gray-800">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Left - Logo & Tagline */}
        <div className="flex flex-col md:flex-row items-center md:gap-2 text-center md:text-left">
          <h1 className="text-xl font-bold cursor-pointer hover:text-yellow-400 transition">
            GetMeaChai
          </h1>
          <p className="text-gray-400 text-sm md:ml-3">
            Fund your projects, support creators & spread kindness ☕
          </p>
        </div>

        {/* Center - Copyright */}
        <div className="text-gray-400 text-sm text-center md:text-left">
          © {new Date().getFullYear()} GetMeaChai. All Rights Reserved.
        </div>

        {/* Right - Social Icons */}
        <div className="flex gap-4">
          <a
            href="#"
            className="hover:text-yellow-400 transition"
            aria-label="Github"
          >
            <Github size={20} />
          </a>
          <a
            href="#"
            className="hover:text-yellow-400 transition"
            aria-label="Twitter"
          >
            <Twitter size={20} />
          </a>
          <a
            href="#"
            className="hover:text-yellow-400 transition"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>
          <a
            href="#"
            className="hover:text-yellow-400 transition"
            aria-label="Mail"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
