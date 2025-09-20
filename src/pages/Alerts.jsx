import React, { useState, useEffect } from 'react';

// --- Icon Components ---
const AlertTriangleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const LocationPinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const SpinnerIcon = () => <svg className="animate-spin h-6 w-6 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>;

// --- AI / API SIMULATION ---
// This function simulates an API call to an AI backend that fetches and prioritizes alerts.
const fetchAlertsForCity = async (city) => {
    console.log(`AI Backend: Fetching alerts for ${city}...`);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay

    const cityAlerts = {
        'Dehradun': [
            { id: 101, priority: "High", title: "Weather Alert: Heavy Rainfall Warning", description: "IMD predicts heavy rainfall over the next 48 hours, with a high risk of landslides in nearby hilly areas.", source: "IMD Dehradun" },
            { id: 102, priority: "Medium", title: "Traffic Advisory: Smart City Construction", description: "Expect delays near Clock Tower due to ongoing pipeline and road work. Commuters are advised to use alternative routes.", source: "Dehradun Traffic Police" },
        ],
        'Delhi': [
            { id: 201, priority: "High", title: "Public Health Alert: Air Quality Index 'Severe'", description: "AQI has crossed 450. Residents are advised to stay indoors, use air purifiers, and wear N95 masks if they must go out.", source: "Central Pollution Control Board" },
            { id: 202, priority: "Medium", title: "Metro Update: Yellow Line Delays", description: "Services on the Yellow Line are running with a delay of 15-20 minutes due to a technical snag at Central Secretariat.", source: "DMRC" },
        ],
        'Mumbai': [
            { id: 301, priority: "High", title: "High Tide Warning", description: "A high tide of 4.8 meters is expected at 1:30 PM. People are advised to stay away from coastal areas like Marine Drive and Worli Seaface.", source: "Brihanmumbai Municipal Corporation" },
            { id: 302, priority: "Low", title: "Water Supply Cut in Andheri", description: "There will be no water supply in parts of Andheri (East) on Sept 16th for pipeline repair work.", source: "MCGM Water Department" },
        ],
        'Bangalore': [
            { id: 401, priority: "Medium", title: "Traffic Congestion: Outer Ring Road", description: "Heavy traffic is reported on the Outer Ring Road between Marathahalli and Bellandur due to a vehicle breakdown.", source: "Bengaluru Traffic Police" },
            { id: 402, priority: "Low", title: "Power Outage Notification", description: "BESCOM has announced a planned power outage in Koramangala 4th Block on Sept 17th for maintenance.", source: "BESCOM" },
        ],
    };

    if (cityAlerts[city]) {
        return cityAlerts[city];
    }
    // For manually entered cities, return a generic "no data" message
    return [];
};


const priorityStyles = {
  High: { border: 'border-red-500', text: 'text-red-800', bg: 'bg-red-100' },
  Medium: { border: 'border-orange-500', text: 'text-orange-800', bg: 'bg-orange-100' },
  Low: { border: 'border-blue-500', text: 'text-blue-800', bg: 'bg-blue-100' },
};

const majorCities = ["Dehradun", "Delhi", "Mumbai", "Bangalore", "Kolkata", "Chennai"];

function Alerts() {
  const [selectedCity, setSelectedCity] = useState('Dehradun');
  const [manualCity, setManualCity] = useState('');
  const [alerts, setAlerts] = useState([]);
  const [status, setStatus] = useState('idle'); // idle, loading, error

  useEffect(() => {
    const getAlerts = async () => {
        if (!selectedCity) return;
        setStatus('loading');
        try {
            const cityToFetch = selectedCity === 'Manual' ? manualCity : selectedCity;
            if (!cityToFetch) {
                setAlerts([]);
                setStatus('idle');
                return;
            }
            const data = await fetchAlertsForCity(cityToFetch);
            setAlerts(data);
            setStatus('idle');
        } catch (error) {
            console.error("Failed to fetch alerts:", error);
            setStatus('error');
        }
    };
    getAlerts();
  }, [selectedCity, manualCity]);

  return (
    <div className="relative isolate min-h-screen bg-gray-50 overflow-hidden">
        <div className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]" aria-hidden="true">
            <div className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#3b82f6] to-[#f472b6] opacity-10 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]" />
        </div>

        <div className="container mx-auto px-4 py-8 sm:py-12 z-10 relative">
            <header className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight sm:text-5xl">Live City Alerts Dashboard</h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
                    Real-time, AI-prioritized public advisories from major cities across India. Select a city to get started.
                </p>
                
                {/* --- City Selection --- */}
                <div className="mt-8 max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><LocationPinIcon /></div>
                        <select
                          value={selectedCity}
                          onChange={(e) => setSelectedCity(e.target.value)}
                          className="w-full appearance-none pl-10 pr-8 py-3 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-blue-500 transition"
                        >
                          {majorCities.map(city => <option key={city} value={city}>{city}</option>)}
                          <option value="Manual">Enter Manually...</option>
                        </select>
                    </div>
                    {selectedCity === 'Manual' && (
                         <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><SearchIcon /></div>
                            <input 
                                type="text" 
                                placeholder="Enter city name..." 
                                value={manualCity} 
                                onChange={(e) => setManualCity(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-blue-500 transition"
                            />
                        </div>
                    )}
                </div>
            </header>

            <main className="space-y-6 max-w-3xl mx-auto">
                {status === 'loading' && (
                    <div className="flex justify-center items-center py-16 flex-col">
                        <SpinnerIcon />
                        <p className="mt-4 text-gray-600">Fetching latest alerts for {selectedCity === 'Manual' ? manualCity : selectedCity}...</p>
                    </div>
                )}
                
                {status === 'idle' && alerts.length > 0 && (
                    alerts.map(alert => (
                        <div key={alert.id} className={`bg-white rounded-xl shadow-md border-l-4 ${priorityStyles[alert.priority].border} transition-all duration-300`}>
                            <div className="p-5 sm:p-6">
                                <div className="flex items-start justify-between">
                                    <h2 className="text-xl font-bold text-gray-800">{alert.title}</h2>
                                    <div className={`flex-shrink-0 inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${priorityStyles[alert.priority].bg} ${priorityStyles[alert.priority].text}`}>
                                        <AlertTriangleIcon /> {alert.priority} Priority
                                    </div>
                                </div>
                                <p className="mt-2 text-gray-700">{alert.description}</p>
                                <p className="mt-4 text-xs text-gray-500 text-right">Source: {alert.source}</p>
                            </div>
                        </div>
                    ))
                )}

                {status === 'idle' && alerts.length === 0 && selectedCity && (
                     <div className="text-center py-16 bg-white/50 rounded-lg shadow-sm">
                        <h3 className="text-lg font-medium text-gray-900">No Active Alerts</h3>
                        <p className="mt-1 text-sm text-gray-500">Our system did not find any high-priority alerts for '{selectedCity === 'Manual' ? manualCity : selectedCity}' at this time.</p>
                    </div>
                )}
            </main>
        </div>
    </div>
  );
}

export default Alerts;

