import React, { useState, useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import 'leaflet.heat'; // Import heatmap plugin

// --- Fix for default Leaflet icon issue with React ---
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

// --- MOCK DATA with REAL Dehradun Coordinates ---
// This function checks for and uses data from ReportIssuesPage, or creates mock data if none exists.
const getIssuesData = () => {
    const reportedIssues = JSON.parse(localStorage.getItem('civic_issues')) || [];
    
    if (reportedIssues.length > 0) {
        // Enhance reported issues with lat/lon for the map if they don't have it
        return reportedIssues.map(issue => ({
            ...issue,
            // Fallback coordinates if locationValue is not in lat,lon format
            locationCoords: issue.locationValue.includes(',') ? issue.locationValue : "30.3165, 78.0322" 
        }));
    }

    // If no user reports, generate mock data for demonstration
    const mockIssues = [
        { id: 1, title: "Major Pothole", category: "Roads", urgency: 'high', locationValue: "Near Clock Tower", locationCoords: "30.3254, 78.0433", reportCount: 15 },
        { id: 2, title: "Streetlight Outage", category: "Safety", urgency: 'high', locationValue: "Vasant Vihar, Block A", locationCoords: "30.3398, 78.0485", reportCount: 8 },
        { id: 3, title: "Overflowing Garbage", category: "Waste", urgency: 'medium', locationValue: "Paltan Bazaar entrance", locationCoords: "30.3249, 78.0423", reportCount: 25 },
        { id: 4, title: "Leaking Water Pipe", category: "Water", urgency: 'high', locationValue: "Ballupur Chowk", locationCoords: "30.3450, 78.0500", reportCount: 12 },
    ];
    return mockIssues;
};

// --- GIS HEATMAP COMPONENT ---
const HeatmapLayer = ({ issues }) => {
    const map = useMap();
    useEffect(() => {
        if (!map || issues.length === 0) return;
        const points = issues.map(issue => {
            const [lat, lng] = issue.locationCoords.split(',').map(Number);
            let intensity = 0.5;
            if (issue.urgency === 'medium') intensity = 0.7;
            if (issue.urgency === 'high') intensity = 1.0;
            return [lat, lng, intensity * (issue.reportCount || 1)];
        });

        const heatLayer = L.heatLayer(points, {
            radius: 30, blur: 20, gradient: { 0.4: 'blue', 0.65: 'lime', 1: 'red' }
        }).addTo(map);

        return () => { map.removeLayer(heatLayer); };
    }, [map, issues]);
    return null;
};

// --- PREDICTIVE ANALYTICS COMPONENT ---
const PredictiveAnalytics = ({ issues }) => {
    const insights = useMemo(() => {
        const generatedInsights = [];
        if (issues.filter(i => i.category === 'Waste').length > 1) {
            generatedInsights.push({ title: "Sanitation Hotspot Alert", description: "High concentration of waste-related reports detected.", recommendation: "Increase collection frequency in hotspot areas." });
        }
        if (new Date().getMonth() >= 6 && new Date().getMonth() <= 8) { // Monsoon season
             generatedInsights.push({ title: "Predictive Monsoon Alert", description: "75% higher chance of waterlogging reports during monsoon season.", recommendation: "Proactively clear city drains and issue travel advisories." });
        }
        return generatedInsights;
    }, [issues]);

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 mb-4">AI-Powered Insights</h3>
            <div className="space-y-4">
                {insights.length > 0 ? insights.map((insight, index) => (
                    <div key={index} className="border-l-4 border-indigo-500 pl-4">
                        <h4 className="font-semibold text-gray-900">{insight.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                        <p className="text-sm font-bold text-indigo-700 mt-2">Recommendation: <span className="font-medium">{insight.recommendation}</span></p>
                    </div>
                )) : <p className="text-gray-500">Not enough data for predictive insights yet.</p>}
            </div>
        </div>
    );
};

// --- MAIN ADMIN COMPONENT ---
function Admin() {
  const [allIssues, setAllIssues] = useState([]);
  
  useEffect(() => {
    const issuesData = getIssuesData();
    setAllIssues(issuesData);
  }, []);

  const dehradunCenter = [30.3165, 78.0322];

  return (
    <div className="min-h-screen bg-gray-100 font-sans p-4">
        <header className="mb-6">
             <h1 className="text-3xl font-bold text-gray-900">City Intelligence Command Center</h1>
             <p className="text-gray-500">Live GIS Dashboard for Dehradun</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 h-[600px] w-full bg-white p-4 rounded-xl shadow-lg">
                <MapContainer center={dehradunCenter} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%', borderRadius: '8px' }}>
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <HeatmapLayer issues={allIssues} />
                    {allIssues.map(issue => (
                        <Marker key={issue.id} position={issue.locationCoords.split(',').map(Number)}>
                            <Popup>
                                <strong>{issue.title}</strong><br/>
                                Location: {issue.locationValue}
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>

            <div className="space-y-6">
                <PredictiveAnalytics issues={allIssues} />
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Top Priority Issues</h3>
                    <ul className="space-y-3 max-h-80 overflow-y-auto">
                        {allIssues
                            .sort((a, b) => (b.reportCount || 1) - (a.reportCount || 1))
                            .slice(0, 5)
                            .map(issue => (
                                <li key={issue.id} className="text-sm">
                                    <p className="font-semibold text-gray-800">{issue.title}</p>
                                    <p className="text-gray-500">{issue.locationValue}</p>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    </div>
  );
}

export default Admin;
