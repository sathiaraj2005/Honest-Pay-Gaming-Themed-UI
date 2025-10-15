// LoginPlaceholder.jsx
import React from "react";
import { Link } from "react-router-dom";
export default function LoginPlaceholder(){
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-6 bg-white rounded-lg shadow">
        <h2 className="text-xl font-semibold">Login route placeholder</h2>
        <p className="mt-2">Use your Login page here. <Link to="/dashboard" className="text-blue-600">Go to dashboard</Link></p>
      </div>
    </div>
  );
}

// SignupPlaceholder.jsx similar
