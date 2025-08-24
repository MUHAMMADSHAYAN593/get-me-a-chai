import React from "react";


export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-white h-[90vh] px-6 text-center relative">

        {/* Heading */}
        <h1 className="font-extrabold text-4xl md:text-6xl mb-4 drop-shadow-lg">
          Buy Me a Chai ☕
        </h1>

        {/* Subheading */}
        <p className="max-w-2xl text-gray-300 text-base md:text-lg leading-relaxed mb-6">
          Welcome to <span className="font-semibold text-yellow-400">GetMeaChai</span> —
          a simple and heartfelt way to support creators, dreamers, and those in need.
          Whether you're a content creator, an artist, or someone working on meaningful projects,
          GetMeaChai allows your supporters to fund your journey — <span className="text-yellow-400">one chai at a time.</span>
          Every contribution makes a difference, helping dreams turn into reality and
          spreading kindness across communities.
        </p>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            type="button"
            className="text-white bg-gradient-to-br from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 shadow-lg focus:ring-4 focus:outline-none focus:ring-yellow-300 dark:focus:ring-yellow-700 font-semibold rounded-lg text-lg px-6 py-3 transition duration-300"
          >
            Start Now
          </button>

          <button
            type="button"
            className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 shadow-lg focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-semibold rounded-lg text-lg px-6 py-3 transition duration-300"
          >
            Read More
          </button>
        </div>

        {/* Decorative Line */}
        <div className="absolute bottom-0 left-0 w-full bg-white h-1 opacity-10"></div>
      </div>

      {/* Features Section */}
      <div className="text-white container mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          Your Fans Can Buy You a Chai
        </h2>

        <div className="flex flex-col md:flex-row gap-8 justify-center items-center md:items-start">

          {/* Card 1 */}
          <div className="bg-blue-900 hover:bg-blue-800 transition-all duration-300 rounded-2xl shadow-lg p-6 flex flex-col items-center gap-4 w-72">
            <img
              className="bg-yellow-300 rounded-full p-2 shadow-lg"
              width={90}
              src="/man.gif"
              alt="Fund Yourself"
            />
            <h3 className="text-xl font-semibold">Fund Yourself</h3>
            <p className="text-gray-300 text-center text-sm">
              Get support from your fans and followers to keep doing what you love.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-blue-900 hover:bg-blue-800 transition-all duration-300 rounded-2xl shadow-lg p-6 flex flex-col items-center gap-4 w-72">
            <img
              className="bg-yellow-300 rounded-full p-2 shadow-lg"
              width={90}
              src="/coin.gif"
              alt="Get Donations"
            />
            <h3 className="text-xl font-semibold">Get Donations</h3>
            <p className="text-gray-300 text-center text-sm">
              Every chai you receive helps fund your journey and creative projects.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-blue-900 hover:bg-blue-800 transition-all duration-300 rounded-2xl shadow-lg p-6 flex flex-col items-center gap-4 w-72">
            <img
              className="bg-yellow-300 rounded-full p-2 shadow-lg"
              width={90}
              src="/group.gif"
              alt="Grow Community"
            />
            <h3 className="text-xl font-semibold">Grow Your Community</h3>
            <p className="text-gray-300 text-center text-sm">
              Connect with people who truly value your work and build strong relationships.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full bg-white h-1 opacity-30 my-10"></div>

      <div className="text-white container mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          Learn About Us
        </h2>
        <div className="relative pb-[56.25%] h-0 my-8">
          <iframe
            className="absolute top-0 left-0 w-full h-full rounded-xl shadow-xl"
            src="https://www.youtube.com/embed/D9N7QaIOkG8?si=GfyfRHP15Nl8Mvsx"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </>
  );
}
