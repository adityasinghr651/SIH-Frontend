import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// --- FULL-PAGE ANIMATED GLOBE (Light Theme) ---
const AnimatedGlobe = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
        viewBox="0 0 1000 1000"
        xmlns="http://www.w3.org/2000/svg"
    >
        <style>{`
            @keyframes rotate { 
                0% { transform: rotateZ(0deg) rotateY(0deg); } 
                100% { transform: rotateZ(10deg) rotateY(360deg); } 
            }
            .globe-group { 
                transform-origin: center; 
                animation: rotate 80s linear infinite; 
            }
        `}</style>
        <defs>
            <radialGradient id="globeGradient" cx="50%" cy="50%" r="50%" fx="25%" fy="25%">
                <stop offset="0%" stopColor="#4a5568" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#1a202c" stopOpacity="0.1" />
            </radialGradient>
        </defs>
        <g className="globe-group">
            <circle cx="500" cy="500" r="300" fill="url(#globeGradient)" />
            <path d="M 200 500 A 300 120 0 0 1 800 500" stroke="#718096" strokeWidth="1" strokeOpacity="0.2" fill="none"/>
            <path d="M 228 380 A 272 96 0 0 1 772 380" stroke="#718096" strokeWidth="1" strokeOpacity="0.15" fill="none"/>
            <path d="M 292 260 A 208 72 0 0 1 708 260" stroke="#718096" strokeWidth="1" strokeOpacity="0.15" fill="none"/>
            <path d="M 228 620 A 272 96 0 0 0 772 620" stroke="#718096" strokeWidth="1" strokeOpacity="0.15" fill="none"/>
            <path d="M 292 740 A 208 72 0 0 0 708 740" stroke="#718096" strokeWidth="1" strokeOpacity="0.15" fill="none"/>
        </g>
    </svg>
);

// --- NEW ANIMATED ICONS (Light Theme) ---
const EasyReportingIcon = () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <style>{`.draw {stroke-dasharray: 20; stroke-dashoffset: 20; animation: draw 1s ease-out 0.5s forwards;} @keyframes draw {to {stroke-dashoffset: 0;}}`}</style>
        <circle cx="12" cy="12" r="10" stroke="#4a5568" strokeWidth="1.5" opacity="0.3"/>
        <path className="draw" d="M8 12.5l2.5 2.5L16 9" stroke="#1a202c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);
const GeoTaggingIcon = () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <style>{`.pulse {animation: pulse 2s infinite ease-in-out;} @keyframes pulse {0%,100% {transform: scale(0.8);} 50% {transform: scale(1.1);}}`}</style>
        <path d="M12 2a8 8 0 00-8 8c0 5.4 6 11 8 11s8-5.6 8-11a8 8 0 00-8-8z" stroke="#4a5568" strokeWidth="1.5" opacity="0.3"/>
        <circle className="pulse" cx="12" cy="10" r="2" fill="#2d3748" style={{transformOrigin: 'center'}}/>
    </svg>
);
const RealTimeUpdatesIcon = () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <style>{`.spin {animation: spin 3s linear infinite;} @keyframes spin {from {transform: rotate(0deg);} to {transform: rotate(360deg);}}`}</style>
        <path d="M12 6V3M16.24 7.76l2.12-2.12M18 12h3M16.24 16.24l2.12 2.12M12 18v3M7.76 16.24l-2.12 2.12M6 12H3M7.76 7.76L5.64 5.64" stroke="#4a5568" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
        <circle className="spin" cx="12" cy="12" r="4" stroke="#1a202c" strokeWidth="2" strokeDasharray="4 8" strokeLinecap="round" style={{transformOrigin: 'center'}}/>
    </svg>
);
const PhotoAttachmentsIcon = () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <style>{`.flash {animation: flash 2.5s infinite ease-in-out;} @keyframes flash {0%,100% {opacity: 0.3;} 50% {opacity: 1;}}`}</style>
        <path d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="#4a5568" strokeWidth="1.5" opacity="0.3"/>
        <circle className="flash" cx="12" cy="13" r="3" fill="#2d3748"/>
    </svg>
);
const CommunityFeedbackIcon = () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <style>{`.pop {animation: pop 3s infinite ease-in-out;} @keyframes pop {0%,100% {transform: translateY(0);} 50% {transform: translateY(-4px);}}`}</style>
        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857m0 0a5.002 5.002 0 01-9.288 0" stroke="#4a5568" strokeWidth="1.5" opacity="0.3"/>
        <circle className="pop" cx="12" cy="7" r="3" fill="#2d3748" style={{transformOrigin: 'center'}}/>
    </svg>
);
const TransparencyRewardsIcon = () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <style>{`.shine {animation: shine 2s infinite;} @keyframes shine {0% {transform: scale(1) rotate(0deg); opacity:1;} 100% {transform: scale(2) rotate(180deg); opacity:0;}}`}</style>
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" stroke="#4a5568" strokeWidth="1.5" opacity="0.3"/>
        <path className="shine" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#1a202c" style={{transformOrigin: 'center'}}/>
    </svg>
);

const features = [
  { icon: <EasyReportingIcon />, name: "Easy Reporting", description: "Quickly submit issues using our simple, guided form." },
  { icon: <GeoTaggingIcon />, name: "Geolocation Tagging", description: "Pinpoint the exact location of the problem for faster response." },
  { icon: <RealTimeUpdatesIcon />, name: "Real-Time Updates", description: "Track the status of your reported issues from start to finish." },
  { icon: <PhotoAttachmentsIcon />, name: "Photo Attachments", description: "Upload images to provide clear visual evidence of the issue." },
  { icon: <CommunityFeedbackIcon />, name: "Community Feedback", description: "View and support reports from fellow citizens." },
  { icon: <TransparencyRewardsIcon />, name: "Transparency & Rewards", description: "Gain recognition for your contributions to a better Dehradun." },
];

export default function FeaturesPanel() {
  return (
    <div className="relative flex-1 bg-gray-100 text-black p-8 lg:p-12 min-h-screen overflow-hidden flex flex-col justify-center items-center">
      {/* Animated Globe */}
      <AnimatedGlobe />

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        {/* Hero Section */}
        <div className="text-center">
            <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-extrabold"
            >
                Your Voice, 
                <span className="shimmer-text ml-4">Your Dream City</span>
            </motion.h1>
            <style>{`
                .shimmer-text {
                    background-image: linear-gradient(
                        -100deg,
                        #1a202c 0%,
                        #4a5568 25%,
                        #1a202c 50%,
                        #4a5568 75%,
                        #1a202c 100%
                    );
                    background-size: 200% auto;
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    animation: shimmer 3s linear infinite;
                }
                @keyframes shimmer {
                    to {
                        background-position: 200% center;
                    }
                }
            `}</style>

            <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto"
            >
                Every report you make helps build cleaner streets, safer neighborhoods,
                and a stronger community. Together, we can transform complaints into
                solutions.
            </motion.p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.name}
              className="bg-white/60 backdrop-blur-md border border-gray-200/50 rounded-2xl p-6 text-center flex flex-col items-center shadow-lg transition-all duration-300 hover:shadow-2xl hover:border-gray-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="flex-shrink-0 h-16 w-16 flex items-center justify-center">
                {feature.icon}
              </div>
              <div className="mt-4">
                <dt className="text-lg leading-6 font-semibold text-gray-900">
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base text-gray-700">
                  {feature.description}
                </dd>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <Link
            to="/report"
            className="inline-block bg-gray-900 text-white font-bold py-4 px-10 rounded-lg text-lg hover:bg-gray-800 transition-all transform hover:scale-105 shadow-xl shadow-gray-400/30"
          >
            Report an Issue!
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

