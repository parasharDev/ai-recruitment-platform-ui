import React from "react";
import { Link } from "react-router-dom";


// export default function Navbar() {
//   return (
//     <div className="w-full h-20 bg-white shadow-md flex items-center justify-between px-6">
//       <Link to="/" className="flex items-center gap-3 text-center">
//         <div className="text-xl font-semibold">Selecta AI</div>
//       </Link>
//       <input
//         type="text"
//         placeholder="Search for candidates"
//         className="input input-bordered w-64"
//       />
//     </div>
//   );
// }



export default function Navbar() {
  return (
    <div className="w-full h-20 bg-white shadow-md flex items-center justify-center px-6 relative">
      <Link to="/" className="flex items-center gap-3 text-center">
        <div className="text-xl font-bold text-blue-600">
          Selecta AI
        </div>
      </Link>

      <div className="absolute right-6 flex items-center gap-3">
        <button 
          className="btn btn-ghost btn-circle"
        >
          
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
          </svg>
        </button>
      </div>

    </div>
  );
}
