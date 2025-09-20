import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import { getReportsByUser } from "../api";
import { useAuth } from '../context/AuthContext';

// --- SVG Icon Components ---
const UserCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" /></svg>;
const DocumentReportIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V7a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const ExclamationCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;

// --- Helper to format date nicely ---
const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

// --- Helper to get status styling ---
const getStatusBadge = (status) => {
    const baseClasses = "px-2.5 py-0.5 text-xs font-semibold rounded-full inline-block";
    switch (status?.toLowerCase()) {
        case 'resolved':
            return <span className={`${baseClasses} bg-green-100 text-green-800`}>Resolved</span>;
        case 'in progress':
            return <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>In Progress</span>;
        case 'submitted':
        default:
            return <span className={`${baseClasses} bg-blue-100 text-blue-800`}>Submitted</span>;
    }
};

const Profile = () => {
    const { user } = useAuth();
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!user || !user.email) {
            setLoading(false);
            return;
        }

        const fetchReports = async () => {
            try {
                // Mock API delay for skeleton loader visibility
                await new Promise(res => setTimeout(res, 1000)); 
                const data = await getReportsByUser(user.email);
                setReports(data.reports || []);
            } catch (err) {
                setError("Could not fetch your reports. Please try again later.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, [user]);

    // --- State: Not Logged In ---
    if (!user) {
        return (
            <div className="bg-gray-50 flex flex-col items-center justify-center text-center p-10 rounded-lg shadow-sm my-8 max-w-4xl mx-auto">
                <UserCircleIcon />
                <h2 className="mt-4 text-2xl font-bold text-gray-800">My Profile</h2>
                <p className="mt-2 text-gray-600">Please <Link to="/login" className="font-medium text-blue-600 hover:underline">log in</Link> to view your submitted issues.</p>
            </div>
        );
    }

    // --- State: Loading ---
    if (loading) {
        return (
             <div className="max-w-4xl mx-auto p-6 animate-pulse">
                <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
                <div className="w-full bg-white border border-gray-200 rounded-lg shadow p-4 space-y-4">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex space-x-4">
                            <div className="flex-1 space-y-2 py-1">
                                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                            </div>
                            <div className="h-6 bg-gray-200 rounded w-20"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // --- State: Error ---
    if (error) {
        return (
            <div className="bg-red-50 flex flex-col items-center justify-center text-center p-10 rounded-lg shadow-sm my-8 max-w-4xl mx-auto border border-red-200">
                <ExclamationCircleIcon />
                <h2 className="mt-4 text-2xl font-bold text-red-800">An Error Occurred</h2>
                <p className="mt-2 text-red-600">{error}</p>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 leading-tight">My Submitted Issues</h1>
                    <p className="text-gray-500 mt-1">A history of all the reports you've submitted.</p>
                </header>
                
                {/* --- State: No Reports Submitted --- */}
                {reports.length === 0 ? (
                    <div className="bg-white text-center p-12 rounded-lg border-2 border-dashed">
                        <DocumentReportIcon />
                        <h3 className="mt-4 text-xl font-medium text-gray-900">No Reports Found</h3>
                        <p className="mt-1 text-sm text-gray-500">You haven't submitted any issues yet. Help improve your community!</p>
                        <div className="mt-6">
                            <Link
                                to="/report"
                                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Submit Your First Report
                            </Link>
                        </div>
                    </div>
                ) : (
                    /* --- State: Reports Found, Display Table --- */
                    <div className="bg-white shadow-md rounded-lg overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Submitted</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th scope="col" className="relative px-6 py-3"><span className="sr-only">View</span></th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {reports.map((report) => (
                                    <tr key={report.id} className="hover:bg-gray-50 transition-colors duration-200">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{report.title}</div>
                                            <div className="text-sm text-gray-500">{report.category}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {formatDate(report.createdAt)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {getStatusBadge(report.status)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <Link to={`/dashboard/issue/${report.id}`} className="text-blue-600 hover:text-blue-900 hover:underline">View Details</Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;