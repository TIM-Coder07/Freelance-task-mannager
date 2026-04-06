import React from "react";
import homeBanner from "../assets/homeBanner.jpeg";

const HomeBanner = () => {
  return (
    <div className="p-5" style={{ backgroundImage: `url(${homeBanner})` }}>
      <div className="max-w-7xl mx-auto py-25">
        <h1 className="text-4xl text-white">
          Hire the best freelancers for any job, online.
        </h1>
        <div className="text-white ml-15 my-5">
          <li>World's largest freelance marketplace</li>
          <li>Any job you can possibly think of</li>
          <li>Save up to 90% & get quotes for free </li>
          <li>Pay only when you're 100% happy </li>
        </div>
        <div className="flex flex-col md:flex-row gap-4 md:gap-5 w-full">
          <button className="bg-pink-600 text-white rounded-xl text-lg sm:text-xl md:text-2xl px-6 sm:px-8 py-4 sm:py-5 w-full md:w-auto">
            Hire a Freelancer
          </button>

          <button className="rounded-xl text-lg sm:text-xl md:text-2xl px-6 sm:px-8 py-4 sm:py-5 text-white border border-white w-full md:w-auto">
            Earn Money Freelancing
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;
