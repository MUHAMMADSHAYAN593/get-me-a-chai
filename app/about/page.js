import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaHeart, FaHandsHelping, FaLightbulb } from 'react-icons/fa';

const About = () => {
  return (
    <div className="text-white pt-24 pb-16">
      {/* Hero-style Section for About Page */}
      <div className="container mx-auto px-6 text-center mb-16">
        <h1 className="font-extrabold text-4xl md:text-6xl mb-4 drop-shadow-lg">
          Our Story
        </h1>
        <p className="max-w-3xl mx-auto text-gray-300 text-base md:text-lg leading-relaxed">
          At **GetMeaChai**, we believe in the power of small gestures to fuel big dreams. We are more than just a platform; we are a community-driven movement dedicated to empowering creators, innovators, and anyone with a passion to share.
        </p>
      </div>

      {/* Mission & Vision Section with Cards */}
      <div className="container mx-auto px-6 py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          What We Stand For
        </h2>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center md:items-stretch">
          
          {/* Mission Card */}
          <div className="bg-blue-900/50 hover:bg-blue-800/60 transition-all duration-300 rounded-2xl shadow-lg p-8 flex flex-col items-center gap-4 max-w-sm w-full">
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full p-4 shadow-lg mb-2">
              <FaHeart size={40} className="text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-white">Our Mission</h3>
            <p className="text-gray-300 text-center text-sm">
              To provide a simple, effective platform for creators to receive direct support from their audience, transforming passion into sustainable projects.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-blue-900/50 hover:bg-blue-800/60 transition-all duration-300 rounded-2xl shadow-lg p-8 flex flex-col items-center gap-4 max-w-sm w-full">
            <div className="bg-gradient-to-br from-purple-600 to-blue-500 rounded-full p-4 shadow-lg mb-2">
              <FaHandsHelping size={40} className="text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-white">Our Vision</h3>
            <p className="text-gray-300 text-center text-sm">
              To build a global community where every creative idea is valued and supported, one chai at a time.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full bg-white h-px opacity-30 my-16"></div>

      {/* Meet the Creator/Team Section */}
      <div className="container mx-auto px-6 py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          Meet the Creator
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="flex-shrink-0">
             <Image
              src="https://avatars.githubusercontent.com/u/191028230?v=4"
              alt="Creator Profile"
              width={192} 
              height={192} 
              className="w-48 h-48 rounded-full border-4 border-yellow-400 object-cover"
            />
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-semibold mb-2">Muhammad Shayan Akhlaq</h3>
            <p className="text-gray-400 mb-4">Founder & Developer</p>
            <p className="text-gray-300 max-w-xl">
              I built GetMeaChai out of a desire to create a simple, direct way for people to support the projects they care about. I believe that every artist, developer, and creator deserves a chance to pursue their passion without financial barriers. My goal is to make a positive impact, one cup of chai at a time.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full bg-white h-px opacity-30 my-16"></div>

      {/* Call to Action Section */}
      <div className="container mx-auto px-6 text-center py-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Start Your Journey?
        </h2>
        <p className="max-w-2xl mx-auto text-gray-300 mb-8">
          Join our growing community of creators and supporters. It only takes a minute to get started and a single chai can make all the difference.
        </p>
        <Link href="/login">
          <button
            type="button"
            className="text-white bg-gradient-to-br from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 shadow-lg focus:ring-4 focus:outline-none focus:ring-yellow-300 dark:focus:ring-yellow-700 font-semibold rounded-lg text-lg px-8 py-4 transition duration-300"
          >
            Start Your Page
          </button>
        </Link>
      </div>
    </div>
  );
};

export default About;