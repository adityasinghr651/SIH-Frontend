import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { format, formatDistanceToNow } from 'date-fns';
import { FiShare2, FiX, FiCalendar } from 'react-icons/fi';
import { getReportById } from '../api';

// --- Leaflet Icon Fix ---
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});


// --- SUB-COMPONENTS (No changes) ---
const StatusBadge = ({ status }) => { /* ... same as before ... */ };
const HeaderSection = ({ issue }) => { /* ... same as before ... */ };
const PhotoGallery = ({ attachments, setSelectedImg }) => { /* ... same as before ... */ };
const StatusTimeline = ({ statusHistory }) => { /* ... same as before ... */ };
const DetailsCard = ({ issue }) => { /* ... same as before ... */ };
const SkeletonLoader = () => { /* ... same as before ... */ };

// =================================================================================
// --- ✨ NEW, STYLISH LEAFLET MAP COMPONENT ---
// =================================================================================
const MapView = ({ position, title }) => {
    const mapRef = useRef();

    const MapUpdater = () => {
        const map = useMap();
        useEffect(() => {
            map.invalidateSize(); // Fixes the gray box issue
            if (position) {
                map.flyTo(position, 15, { animate: true, duration: 1.5 });
            }
        }, [map, position]);
        return null;
    };

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <MapContainer
                ref={mapRef}
                center={position}
                zoom={15}
                scrollWheelZoom={false}
                style={{ height: '300px', width: '100%' }}
            >
                {/* This is the key change: a new URL for a beautiful map theme! */}
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                />
                <Marker position={position}>
                    <Popup>{title}</Popup>
                </Marker>
                <MapUpdater />
            </MapContainer>
        </div>
    );
};


// --- MAIN PAGE COMPONENT ---
const IssueDetailPage = () => {
    const { issueId } = useParams();
    const [issue, setIssue] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedImg, setSelectedImg] = useState(null);

    useEffect(() => {
        const fetchIssue = async () => {
            try {
                const data = await getReportById(issueId);
                if (!data || !data.report) throw new Error("Report not found");
                setIssue(data.report);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchIssue();
    }, [issueId]);

    if (loading) return <SkeletonLoader />;
    if (error || !issue) return <div className="text-center py-20 text-red-500">Error: {error || "Issue not found."}</div>;

    // Leaflet uses an array for coordinates: [lat, lng]
    let position;
    const dehradunCoords = [30.3165, 78.0322];
    if (issue.location && typeof issue.location === "string") {
        const locationCoords = issue.location.match(/Lat: ([-.\d]+), Lon: ([-.\d]+)/);
        position = locationCoords
            ? [parseFloat(locationCoords[1]), parseFloat(locationCoords[2])]
            : dehradunCoords;
    } else {
        position = dehradunCoords;
    }

    // The rest of your component remains the same
    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
                <HeaderSection issue={issue} />
                <motion.div
                    className="mt-8 grid grid-cols-1 lg-grid-cols-3 gap-8 items-start"
                    initial="hidden" animate="visible"
                    variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
                >
                    <motion.div className="lg:col-span-2 space-y-8" variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h2 className="text-2xl font-semibold text-gray-700 mb-3">Description</h2>
                            <p className="text-gray-600 whitespace-pre-wrap leading-relaxed">{issue.description || "No description provided."}</p>
                        </div>
                        {issue.attachments?.length > 0 && <PhotoGallery attachments={issue.attachments} setSelectedImg={setSelectedImg} />}
                        <StatusTimeline statusHistory={issue.statusHistory} />
                    </motion.div>
                    <motion.div className="space-y-8" variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}>
                        <DetailsCard issue={issue} />
                        <MapView position={position} title={issue.title} />
                    </motion.div>
                </motion.div>
            </div>
            <AnimatePresence>
                {/* ... Photo Modal ... */}
            </AnimatePresence>
        </div>
    );
};

export default IssueDetailPage;