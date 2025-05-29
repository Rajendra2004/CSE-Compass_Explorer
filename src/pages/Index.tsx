import React from "react";
import { Link } from "react-router-dom";
import { Rocket } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import UserDashboard from "@/components/UserDashboard";
import { useAuth } from "@/contexts/AuthContext";

const Index = () => {
  const { user } = useAuth();

  // Show dashboard for authenticated users
  if (user) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <UserDashboard />
        </div>
      </div>
    );
  }

  // Show landing page for non-authenticated users
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-4">
          Welcome to <span className="text-blue-600">CSE Compass</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-700 mb-8">
          Your guide to mastering Computer Science and Engineering.
        </p>
        <div className="space-x-4">
          <Link to="/courses">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition duration-300">
              Explore Courses
            </button>
          </Link>
          <Link to="/dsa">
            <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition duration-300">
              Practice DSA
            </button>
          </Link>
        </div>
        <div className="mt-12">
          <Rocket className="h-12 w-12 mx-auto text-blue-500 animate-bounce" />
          <p className="mt-2 text-sm text-gray-500">Start your journey today!</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
