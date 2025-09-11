import React from 'react';
import { Link } from 'react-router-dom';

// TODO: Replace these placeholder icons with actual SVG files from /src/assets
// For example: import { ReactComponent as ReportIcon } from '../assets/report-icon.svg';

const features = [
  {
    icon: <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>,
    name: 'Easy Reporting',
    description: 'Quickly submit issues using our simple, guided form.',
  },
  {
    icon: <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>,
    name: 'Geolocation Tagging',
    description: 'Pinpoint the exact location of the problem for faster response.',
  },
  {
    icon: <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>,
    name: 'Real-Time Updates',
    description: 'Track the status of your reported issues from start to finish.',
  },
  {
    icon: <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>,
    name: 'Photo Attachments',
    description: 'Upload images to provide clear visual evidence of the issue.',
  },
  {
    icon: <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>,
    name: 'Community Feedback',
    description: 'View and support reports submitted by other citizens.',
  },
];

function FeaturesPanel() {
  return (
    <div className="flex-1 p-8 lg:p-12">
      <div className="max-w-2xl">
        {/* TODO: Replace with content from your content writer */}
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
          Building a Better Community, Together.
        </h1>
        <p className="mt-6 text-xl text-gray-600">
          Good civic sense is the cornerstone of a thriving society. By taking responsibility for our shared spaces, we create a cleaner, safer, and more accountable community for everyone.
        </p>

        <div className="mt-10">
          <dl className="space-y-8">
            {features.map((feature) => (
              <div key={feature.name} className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100">
                    {feature.icon}
                  </div>
                </div>
                <div className="ml-4">
                  <dt className="text-lg leading-6 font-medium text-gray-900">{feature.name}</dt>
                  <dd className="mt-1 text-base text-gray-500">{feature.description}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-12">
          <Link
            to="/report"
            className="inline-block bg-green-600 text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-green-700 transition-colors shadow-lg"
          >
            Report an Issue Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default FeaturesPanel;
