import React from "react";
import { useLoaderData } from "react-router";

const DefaultData = () => {
  const data = useLoaderData();
  console.log(data);

  return (
    <div className="grid grid-cols-3 gap-5">
      {data.map((job) => (
        <div className="max-w-sm rounded-2xl shadow-lg border border-gray-200 bg-white p-5 hover:shadow-2xl transition duration-300">
          <div className="flex justify-between items-center mb-4">
            <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
              {job.category}
            </span>
            <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
              {job.level}
            </span>
          </div>

          <h2 className="text-xl font-bold text-gray-800 mb-2">{job.title}</h2>

          <p className="text-gray-600 text-sm mb-4">{job.description}</p>

          <div className="space-y-2 text-sm text-gray-700 mb-4">
            <p>
              <span className="font-semibold">Client:</span> {job.client}
            </p>
            <p>
              <span className="font-semibold">Budget:</span> ${job.budget}
            </p>
            <p>
              <span className="font-semibold">Deadline:</span> {job.deadline}
            </p>
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded-xl font-medium hover:bg-blue-700 transition">
            Bid Now
          </button>
        </div>
      ))}
    </div>
  );
};

export default DefaultData;
