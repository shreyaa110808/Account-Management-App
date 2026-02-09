import React from "react";
import Navbar from "./Navbar";

function DashboardLayout({ children }) {
  return (
    <div className="d-flex">
      <div className="flex-grow-1">
        <div className="container-fluid mt-4">
          {children}
        </div>

      </div>
    </div>
  );
}

export default DashboardLayout;
