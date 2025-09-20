import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// --- MOCK DATA (Simulates a real-time database) ---
// In a real application, this data would come from a Firestore database.
// The `reportCount` is what our "AI" will use to rank the issues.
const initialIssues = [
  { id: 1, title: "Major Pothole on Rajpur Road", description: "A large and dangerous pothole near the main intersection is causing traffic issues and potential vehicle damage.", location: "Rajpur Road, Dehradun", status: "Reported", reportCount: 127, category: "Roads" },
  { id: 2, title: "Streetlight Outage in Vasant Vihar", description: "The entire main street in Vasant Vihar has been without light for three nights, raising safety concerns.", location: "Vasant Vihar, Dehradun", status: "In Progress", reportCount: 89, category: "Safety" },
  { id: 3, title: "Overflowing Garbage Dump near Clock Tower", description: "The public garbage collection point has not been cleared for over a week. It's becoming a health hazard.", location: "Clock Tower, Dehradun", status: "Reported", reportCount: 215, category: "Waste" },
  { id: 4, title: "Leaking Water Pipe at Ballupur Chowk", description: "Clean water has been leaking from a pipe for days, leading to wastage and waterlogging.", location: "Ballupur Chowk, Dehradun", status: "Resolved", reportCount: 45, category: "Water" },
  { id: 5, title: "Illegal Parking near Pacific Mall", description: "Cars are consistently parked in the no-parking zone, causing severe traffic congestion daily.", location: "Pacific Mall, Dehradun", status: "Reported", reportCount: 153, category: "Traffic" },
  { id: 6, title: "Broken Playground Equipment at Gandhi Park", description: "The main slide in the children's area is broken and has sharp edges, making it unsafe for kids.", location: "Gandhi Park, Dehradun", status: "In Progress", reportCount: 62, category: "Public Spaces" },
];

// --- Helper Components for UI ---

// Icon for the number of reports
const UserAlertIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
    </svg>
);

// Map Pin Icon
const MapPinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
    </svg>
);


function IssueTracker() {
  const [issues, setIssues] = useState([]);

  // --- AI Ranking Simulation ---
  // This effect simulates an AI model sorting the issues by reportCount.
  // It runs once when the component mounts.
  useEffect(() => {
    const aiRankedIssues = [...initialIssues].sort((a, b) => b.reportCount - a.reportCount);
    setIssues(aiRankedIssues);
  }, []);
  
  const getStatusClass = (status) => {
    switch (status) {
        case 'Reported': return 'bg-red-100 text-red-800';
        case 'In Progress': return 'bg-yellow-100 text-yellow-800';
        case 'Resolved': return 'bg-green-100 text-green-800';
        default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">Live Issue Dashboard</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Issues are automatically ranked by our AI based on community impact—the more citizens report a problem, the higher its priority.
          </p>
        </motion.div>

        <div className="space-y-6">
          {issues.map((issue, index) => (
            <motion.div
              key={issue.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-200/80 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="p-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-start">
                    {/* Left side: Title and Location */}
                    <div className="flex-1 mb-4 sm:mb-0">
                        <div className="flex items-center mb-2">
                            <span className="text-2xl font-bold text-gray-500 mr-4">#{index + 1}</span>
                            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">{issue.title}</h2>
                        </div>
                        <div className="flex items-center text-gray-500">
                           <MapPinIcon/>
                           <span>{issue.location}</span>
                        </div>
                    </div>
                    {/* Right side: Report Count */}
                    <div className="flex-shrink-0 flex items-center bg-blue-100 text-blue-800 font-bold py-2 px-4 rounded-full text-lg">
                        <UserAlertIcon/>
                        {issue.reportCount} Alerts
                    </div>
                </div>

                <p className="mt-4 text-gray-600">{issue.description}</p>
                
                <div className="mt-6 pt-4 border-t border-gray-200 flex items-center justify-between">
                    <div>
                        <span className="font-semibold text-gray-700">Status:</span>
                        <span className={`ml-2 font-bold px-3 py-1 rounded-full text-sm ${getStatusClass(issue.status)}`}>
                            {issue.status}
                        </span>
                    </div>
                    <span className="text-sm text-gray-400 font-mono">ID: CIVIC-{String(issue.id).padStart(4, '0')}</span>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default IssueTracker;

