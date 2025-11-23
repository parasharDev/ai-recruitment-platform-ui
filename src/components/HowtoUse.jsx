import React from "react";

const HowtoUse = () => {
  return (
    <div className="mt-20 flex justify-center">
      <div className="bg-base-100 border border-base-300 rounded-xl p-10 w-2/3 shadow">
        <h2 className="text-2xl font-bold mb-4 text-center">
          📄 How to begin?
        </h2>
        <ul className="text-md space-y-4 text-gray-700">
          <li>
            1. Click the <strong>AI icon</strong> to provide a Job Description
          </li>
          <li>
            2. <strong>Selecta AI</strong> will analyze the JD and fetch top
            matching candidates
          </li>
          <li>
            3. Results will appear here <strong>automatically</strong>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default HowtoUse;
