import { MoveRight } from "lucide-react";
import React from "react";
import bgImg from "../assets/cloud.jpg";
import cards from "../assets/make-it-real-cards-m.png";

const MakeItReal = () => {
  return (
    <div
      style={{ backgroundImage: `url(${bgImg})` }}
      className="bg-cover bg-center bg-no-repeat px-4 sm:px-6 lg:px-10 py-12"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 text-white">
        
        {/* Left Content */}
        <div className="w-full lg:w-2/3">
          <h1 className="text-3xl sm:text-4xl font-bold mb-8 leading-snug">
            <span className="text-pink-500">Make it real</span> with Freelancer
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            <div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-2">The best talent</h3>
              <p className="text-gray-200 text-sm leading-6">
                Discover reliable professionals by exploring their portfolios and
                immersing yourself in the feedback shared on their profiles.
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-2">Fast bids</h3>
              <p className="text-gray-200 text-sm leading-6">
                Get quick responses from skilled freelancers ready to work on
                your project and bring your ideas to life.
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-2">Quality work</h3>
              <p className="text-gray-200 text-sm leading-6">
                With Freelancer's talent pool of over 87.3 million professionals
                at your fingertips, you'll find quality talent to get what you
                need done.
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-2">Be in control</h3>
              <p className="text-gray-200 text-sm leading-6">
                Stay in the loop while on the move. Chat with your freelancers
                and get real-time updates with our mobile app. Anytime, anywhere.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-2xl sm:text-3xl font-semibold mb-3">
              Make your dreams a reality.
            </h3>

            <button className="flex items-center gap-2 px-4 py-5 rounded bg-pink-600 text-white hover:text-pink-300 transition text-lg font-medium">
              Get started now
              <MoveRight size={20} />
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-1/3 flex justify-center">
          <img
            src={cards}
            alt="Cards"
            className="w-full max-w-sm md:max-w-md lg:max-w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default MakeItReal;