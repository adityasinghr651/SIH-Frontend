import React, { useState, useMemo } from 'react';

// --- Icon Components (self-contained for simplicity) ---
const AlertTriangleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;
const TrafficIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const WeatherIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>;
const HealthIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>;
const UtilitiesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const LocationPinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;


// --- Mock Data for Alerts ---
const alertsData = [
  {
    id: 1,
    severity: "Critical",
    title: "Landslide Warning: Mussoorie Road",
    timestamp: "2025-09-10T18:30:00Z",
    category: "Weather",
    location: "Mussoorie",
    description: "Due to heavy rainfall, there is a high risk of landslides on the Dehradun-Mussoorie road, particularly near Galogi Power House. All residents and tourists are advised to avoid travel on this route until further notice.",
    affectedArea: "Dehradun-Mussoorie Road, KM markers 12-18.",
    recommendedActions: "Postpone all non-essential travel. Use alternative routes if necessary. Stay updated via official channels.",
    source: "District Disaster Management Authority, Dehradun",
  },
  {
    id: 2,
    severity: "High",
    title: "Water Supply Disruption in Rajpur Road Area",
    timestamp: "2025-09-10T14:00:00Z",
    category: "Utilities",
    location: "Dehradun City",
    description: "An urgent pipeline repair work is underway, which will affect water supply to the entire Rajpur Road and adjacent colonies. Supply is expected to be restored by 11:00 AM tomorrow (Sep 11).",
    affectedArea: "Rajpur Road, Jakhan, Dhoran Khas, and nearby areas.",
    recommendedActions: "Store adequate water for your needs. We regret the inconvenience caused.",
    source: "Uttarakhand Jal Sansthan, Dehradun",
  },
  {
    id: 3,
    severity: "Medium",
    title: "Traffic Advisory: Clock Tower (Ghanta Ghar)",
    timestamp: "2025-09-10T11:20:00Z",
    category: "Traffic",
    location: "Dehradun City",
    description: "Heavy traffic congestion is expected around Clock Tower due to a public procession scheduled from 4:00 PM to 6:00 PM today. Commuters are advised to plan their travel accordingly.",
    affectedArea: "Clock Tower and connecting roads (Chakrata Rd, Rajpur Rd, Paltan Bazaar).",
    recommendedActions: "Avoid the area during the specified time. Use public transport where possible.",
    source: "Dehradun Traffic Police",
  },
  {
    id: 4,
    severity: "Low",
    title: "Planned Power Outage for Maintenance",
    timestamp: "2025-09-09T09:00:00Z",
    category: "Utilities",
    location: "Premnagar",
    description: "A planned power outage is scheduled for September 12th from 10:00 AM to 2:00 PM for routine grid maintenance.",
    affectedArea: "Premnagar, IMA, and surrounding localities.",
    recommendedActions: "Please charge your devices and complete any electricity-dependent tasks beforehand.",
    source: "Uttarakhand Power Corporation Ltd. (UPCL)",
  },
  {
    id: 5,
    severity: "High",
    title: "Dengue Awareness Camp",
    timestamp: "2025-09-08T15:00:00Z",
    category: "Health",
    location: "Dehradun City",
    description: "A public health camp for Dengue awareness and prevention will be held at the Parade Ground. Free check-ups and information will be available.",
    affectedArea: "All citizens of Dehradun are invited.",
    recommendedActions: "Attend the camp to learn about preventing mosquito breeding. Get tested if you have fever-like symptoms.",
    source: "Chief Medical Officer, Dehradun",
  }
];

const severityStyles = {
  Critical: { bg: 'bg-red-100', border: 'border-red-500', text: 'text-red-800', iconBg: 'bg-red-500' },
  High: { bg: 'bg-orange-100', border: 'border-orange-500', text: 'text-orange-800', iconBg: 'bg-orange-500' },
  Medium: { bg: 'bg-yellow-100', border: 'border-yellow-500', text: 'text-yellow-800', iconBg: 'bg-yellow-500' },
  Low: { bg: 'bg-blue-100', border: 'border-blue-500', text: 'text-blue-800', iconBg: 'bg-blue-500' },
};

const categoryIcons = {
  Traffic: <TrafficIcon />,
  Weather: <WeatherIcon />,
  Health: <HealthIcon />,
  Utilities: <UtilitiesIcon />,
};

// Get a unique list of locations from the data for the dropdown
const locations = ["All Locations", ...Array.from(new Set(alertsData.map(alert => alert.location)))];

function Alerts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  
  const filteredAlerts = useMemo(() => {
    return alertsData
      .filter(alert => {
        const matchesLocation = selectedLocation === 'All Locations' || alert.location === selectedLocation;
        const matchesSearch = searchTerm === '' ||
          alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          alert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          alert.affectedArea.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesLocation && matchesSearch;
      })
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }, [searchTerm, selectedLocation]);

  return (
    <div className="relative isolate min-h-screen bg-gray-50 overflow-hidden">
        {/* --- Background Shine Effect --- */}
        <div className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]" aria-hidden="true">
            <div className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#fb923c] opacity-20 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]" style={{clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'}} />
        </div>

        <div className="container mx-auto px-4 py-8 sm:py-12 z-10 relative">
            <header className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight sm:text-5xl">Live Alerts & Advisories</h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
                    Stay informed about important public safety announcements, service disruptions, and emergency information for Dehradun.
                </p>
                
                {/* --- Filters Section --- */}
                <div className="mt-8 max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><SearchIcon /></div>
                        <input type="text" placeholder="Search alerts..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"/>
                    </div>
                     <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><LocationPinIcon /></div>
                        <select
                          value={selectedLocation}
                          onChange={(e) => setSelectedLocation(e.target.value)}
                          className="w-full appearance-none pl-10 pr-8 py-3 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        >
                          {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                        </select>
                    </div>
                </div>
            </header>

            <main className="space-y-6">
                {filteredAlerts.length > 0 ? (
                    filteredAlerts.map(alert => (
                        <div key={alert.id} className={`bg-white rounded-xl shadow-md border-l-4 ${severityStyles[alert.severity].border} hover:shadow-lg hover:scale-[1.02] transition-all duration-300`}>
                            <div className="p-5 sm:p-6">
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                                    <div>
                                        <div className="flex items-center">
                                            <span className={`p-2 rounded-full text-white ${severityStyles[alert.severity].iconBg}`}>
                                                {categoryIcons[alert.category] || <AlertTriangleIcon />}
                                            </span>
                                            <h2 className="ml-3 text-xl font-bold text-gray-800">{alert.title}</h2>
                                        </div>
                                        <p className="mt-1 text-sm text-gray-500">
                                            Issued: {new Date(alert.timestamp).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                                        </p>
                                    </div>
                                    <div className={`mt-2 sm:mt-0 flex-shrink-0 inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${severityStyles[alert.severity].bg} ${severityStyles[alert.severity].text}`}>
                                        <AlertTriangleIcon /> {alert.severity}
                                    </div>
                                </div>

                                <p className="mt-4 text-gray-700">{alert.description}</p>
                                
                                <div className="mt-5 border-t border-gray-200 pt-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <h4 className="font-semibold text-gray-800">Affected Area:</h4>
                                        <p className="text-gray-600">{alert.affectedArea}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800">Recommended Actions:</h4>
                                        <p className="text-gray-600">{alert.recommendedActions}</p>
                                    </div>
                                </div>
                                <p className="mt-4 text-xs text-gray-500 text-right">Source: {alert.source}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-16 bg-white rounded-lg shadow-sm">
                        <h3 className="text-lg font-medium text-gray-900">No matching alerts found.</h3>
                        <p className="mt-1 text-sm text-gray-500">The system is clear, or your search and location filters returned no results.</p>
                    </div>
                )}
            </main>
        </div>
    </div>
  );
}

export default Alerts;

