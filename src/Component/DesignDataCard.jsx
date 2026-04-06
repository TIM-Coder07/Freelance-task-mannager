import React from 'react';

const DesignDataCard = (project) => {
     const {
    title,
    category,
    budget,
    deadline,
    client,
    level,
    description,
  } = project;

  return (
    <div className="border rounded-xl p-5 shadow-md bg-white space-y-3">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="text-sm text-gray-500">{category}</p>

      <p>
        <span className="font-semibold">Client:</span> {client}
      </p>

      <p>
        <span className="font-semibold">Budget:</span> ${budget}
      </p>

      <p>
        <span className="font-semibold">Deadline:</span> {deadline}
      </p>

      <p>
        <span className="font-semibold">Level:</span> {level}
      </p>

      <p className="text-gray-700">{description}</p>

      <button className="btn btn-primary mt-3">View Details</button>
    </div>
  );
};


export default DesignDataCard;