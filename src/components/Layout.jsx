import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Breadcrumb from "./Breadcrumb";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-base-200 flex">
      <Sidebar />
      <div className="ml-32 w-full">
        <Navbar />

        <div className="p-6">
          <Breadcrumb />
          {children}
        </div>
      </div>
    </div>

    // <div className="min-h-screen bg-base-200">
    //   <div className="fixed top-0 left-0 w-full z-50">
    //     <Navbar />
    //   </div>
    //   <div className="flex pt-16"> 
    //     <div className="fixed top-16 left-0 h-full">
    //       <Sidebar />
    //     </div>
    //     <div className="ml-56 mt-0 p-6 w-full">
    //       <Breadcrumb />
    //       {children}
    //     </div>
    //   </div>
    // </div>
  );
}
