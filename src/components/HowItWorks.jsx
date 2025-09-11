import React from "react";
import { Link } from "react-router-dom";

// Steps data
const steps = [
  {
    title: "Submit a Report",
    description:
      "Click on 'Report an Issue' and fill the form with category, description, and location. You can attach photos for better understanding.",
    icon: "📝",
  },
  {
    title: "Official Review",
    description:
      "Your report is reviewed by the concerned municipal department (like Nagar Nigam, Jal Sansthan). A unique tracking ID is assigned.",
    icon: "👨‍💼",
  },
  {
    title: "Work in Progress",
    description:
      "A dedicated field team starts working. You can log in to track the status changing from 'Open' → 'In Progress'.",
    icon: "🔧",
  },
  {
    title: "Issue Resolved",
    description:
      "Once completed, the issue is marked as 'Resolved'. You’ll be notified and can give feedback for better service.",
    icon: "✅",
  },
];

function HowItWorks() {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      {/* --- Header --- */}
      <header className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-800">How It Works</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
          Our process is simple, transparent, and effective. Here’s how your
          issues get resolved step by step.
        </p>
      </header>

      {/* --- Steps --- */}
      <div className="max-w-4xl mx-auto space-y-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 flex items-start space-x-4 hover:shadow-lg transition-shadow"
          >
            <div className="text-3xl">{step.icon}</div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">
                {step.title}
              </h3>
              <p className="text-gray-600 mt-2">{step.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* --- CTA --- */}
      <div className="text-center mt-16">
        <h2 className="text-2xl font-bold text-gray-800">
          Ready to make a difference?
        </h2>
        <p className="mt-2 text-gray-600">
          Report issues today and help build a better Dehradun.
        </p>
        <Link
          to="/report"
          className="mt-6 inline-block bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-green-700 transition-colors shadow-lg"
        >
          Report an Issue Now
        </Link>
      </div>
    </div>
  );
}

export default HowItWorks;
