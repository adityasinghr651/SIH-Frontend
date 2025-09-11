import React, { useState, useMemo } from 'react';

// --- Icon Components ---
const EyeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const PencilIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;

// --- Mock Data for the Admin Dashboard ---
const mockReports = [
  { id: 'DDN-735', title: 'Large Pothole on Rajpur Road', category: 'Roads', submittedOn: '2025-09-10', location: 'Jakhan', urgency: 'High', status: 'Open' },
  { id: 'DDN-734', title: 'Streetlight Not Working', category: 'Lighting', submittedOn: '2025-09-10', location: 'Ballupur Chowk', urgency: 'Medium', status: 'In Progress' },
  { id: 'DDN-732', title: 'Garbage Overflowing from Bin', category: 'Sanitation', submittedOn: '2025-09-09', location: 'Paltan Bazaar', urgency: 'High', status: 'Resolved' },
  { id: 'DDN-731', title: 'Leaking Water Pipe', category: 'Water', submittedOn: '2025-09-09', location: 'Premnagar', urgency: 'Critical', status: 'In Progress' },
  { id: 'DDN-729', title: 'Fallen Tree Branch Blocking Road', category: 'Other', submittedOn: '2025-09-08', location: 'Mussoorie Diversion', urgency: 'High', status: 'Resolved' },
  { id: 'DDN-728', title: 'Broken Pavement on Footpath', category: 'Roads', submittedOn: '2025-09-07', location: 'EC Road', urgency: 'Low', status: 'Open' },
];

// --- Light Theme Styles ---
const statusStyles = {
    Open: 'bg-blue-100 text-blue-800',
    'In Progress': 'bg-yellow-100 text-yellow-800',
    Resolved: 'bg-green-100 text-green-800',
};

const urgencyStyles = {
    Low: 'bg-gray-100 text-gray-800',
    Medium: 'bg-orange-100 text-orange-800',
    High: 'bg-red-100 text-red-800',
    Critical: 'bg-red-500 text-white animate-pulse',
};


export default function Admin() {
    const [reports, setReports] = useState(mockReports);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    const filteredReports = useMemo(() => {
        return reports
            .filter(report => statusFilter === 'All' || report.status === statusFilter)
            .filter(report => report.title.toLowerCase().includes(searchTerm.toLowerCase()) || report.id.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [reports, searchTerm, statusFilter]);
    
    const stats = useMemo(() => ({
        total: reports.length,
        open: reports.filter(r => r.status === 'Open').length,
        inProgress: reports.filter(r => r.status === 'In Progress').length,
        resolved: reports.filter(r => r.status === 'Resolved').length,
    }), [reports]);


    const StatCard = ({ title, value, color }) => (
        <div className={`relative p-6 rounded-xl bg-white border border-gray-200 shadow-sm overflow-hidden`}>
            <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 w-full bg-gradient-to-r ${color}`}></div>
            <p className="text-sm text-gray-600">{title}</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
    );
    
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* --- Header --- */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <button className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors shadow hover:shadow-md">
            + Create New Report
          </button>
        </div>

        {/* --- Stats Cards --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Total Reports" value={stats.total} color="from-purple-500 to-indigo-500" />
            <StatCard title="Pending Review" value={stats.open} color="from-blue-500 to-cyan-500" />
            <StatCard title="In Progress" value={stats.inProgress} color="from-yellow-500 to-orange-500" />
            <StatCard title="Resolved" value={stats.resolved} color="from-green-500 to-teal-500" />
        </div>

        {/* --- Main Content: Table and Filters --- */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-lg">
            {/* --- Filters and Search --- */}
            <div className="flex flex-col md:flex-row items-center justify-between mb-4">
                <div className="relative w-full md:w-1/3">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><SearchIcon /></div>
                    <input 
                        type="text" 
                        placeholder="Search by ID or title..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                </div>
                <div className="mt-4 md:mt-0">
                    <select 
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-gray-50 border border-gray-300 rounded-lg text-gray-900 py-2 px-4 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    >
                        <option>All</option>
                        <option>Open</option>
                        <option>In Progress</option>
                        <option>Resolved</option>
                    </select>
                </div>
            </div>

            {/* --- Reports Table --- */}
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Report ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Urgency</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {filteredReports.map((report) => (
                            <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{report.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{report.title}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{report.submittedOn}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${urgencyStyles[report.urgency]}`}>
                                        {report.urgency}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusStyles[report.status]}`}>
                                        {report.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <button className="text-gray-500 hover:text-blue-600 mr-4 transition-colors"><EyeIcon /></button>
                                    <button className="text-gray-500 hover:text-orange-600 transition-colors"><PencilIcon /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {filteredReports.length === 0 && (
                    <div className="text-center py-8">
                        <p className="text-gray-500">No reports found matching your criteria.</p>
                    </div>
                 )}
            </div>
        </div>
      </div>
    </div>
  );
}

