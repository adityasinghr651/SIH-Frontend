import React, { useState, useMemo } from 'react';

// --- Icon Components (self-contained for simplicity) ---
const PhoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>;
const BuildingOfficeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>;
const GlobeAltIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9m-9 9a9 9 0 00-9-9" /></svg>;
const DocumentTextIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const QuestionMarkCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;

// --- Resource Data ---
// In a real app, this data would likely come from an API.
const resourceData = [
  {
    category: "Emergency Services",
    icon: <PhoneIcon />,
    color: "red",
    items: [
      { title: "Police", content: "Dial 112 for any emergency", link: "tel:112" },
      { title: "Fire & Rescue", content: "Dial 101 for fire-related incidents", link: "tel:101" },
      { title: "Ambulance", content: "Dial 108 or 102 for medical help", link: "tel:108" },
      { title: "Disaster Management (Dehradun)", content: "0135-2726066 for natural calamities", link: "tel:01352726066" },
    ],
  },
  {
    category: "Municipal Departments (Dehradun)",
    icon: <BuildingOfficeIcon />,
    color: "blue",
    items: [
      { title: "Dehradun Nagar Nigam", content: "Official website for city services", link: "https://nagarnigamdehradun.com/" },
      { title: "Water Works (Jal Sansthan)", content: "For water supply and billing issues", link: "#" },
      { title: "Waste Management", content: "Report garbage collection problems", link: "/report" },
      { title: "Property Tax Inquiry", content: "Access the online payment portal", link: "#" },
    ],
  },
  {
    category: "State Level Online Portals",
    icon: <GlobeAltIcon />,
    color: "green",
    items: [
      { title: "Uttarakhand CM Helpline", content: "Dial 1905 for any state-level grievance", link: "tel:1905" },
      { title: "e-District Uttarakhand", content: "Apply for certificates and services online", link: "https://eservices.uk.gov.in/" },
      { title: "UK Power Corporation (UPCL)", content: "Pay electricity bills online", link: "https://www.upcl.org/" },
      { title: "Right to Information (RTI)", content: "Learn how to file an RTI online", link: "#" },
    ],
  },
  {
    category: "Know Your Rights & Laws",
    icon: <DocumentTextIcon />,
    color: "purple",
    items: [
      { title: "Consumer Rights", content: "Contact the National Consumer Helpline", link: "#" },
      { title: "Public Information (RTI)", content: "Understand the Right to Information Act", link: "#" },
      { title: "Citizen's Charter", content: "View service delivery standards", link: "#" },
      { title: "Environmental Laws", content: "Learn about waste & pollution regulations", link: "#" },
    ],
  },
  {
    category: "Frequently Asked Questions",
    icon: <QuestionMarkCircleIcon />,
    color: "yellow",
    items: [
      { title: "How do I report a broken streetlight?", content: "Use our 'Report Issue' form", link: "/report" },
      { title: "How can I track the status of my report?", content: "Login to your account dashboard", link: "/login" },
      { title: "How is property tax calculated?", content: "View municipal guidelines here", link: "#" },
      { title: "Who to contact for water logging issues?", content: "Call the Nagar Nigam helpline", link: "#" },
    ],
  },
];


function ResourcesPage() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredResources = useMemo(() => {
        if (!searchTerm) return resourceData;
        
        const lowercasedFilter = searchTerm.toLowerCase();
        
        return resourceData.map(category => {
            const filteredItems = category.items.filter(item =>
                item.title.toLowerCase().includes(lowercasedFilter) ||
                item.content.toLowerCase().includes(lowercasedFilter)
            );
            return { ...category, items: filteredItems };
        }).filter(category => category.items.length > 0);

    }, [searchTerm]);

    const colorVariants = {
        red: 'from-red-50 to-red-100 border-red-200',
        blue: 'from-blue-50 to-blue-100 border-blue-200',
        green: 'from-green-50 to-green-100 border-green-200',
        purple: 'from-purple-50 to-purple-100 border-purple-200',
        yellow: 'from-yellow-50 to-yellow-100 border-yellow-200',
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 py-8 sm:py-12">
                
                {/* --- Header & Search Bar --- */}
                <header className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight sm:text-5xl">Resource Center</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
                        Find important contacts, access online services, and learn more about your civic rights and responsibilities.
                    </p>
                    <div className="mt-8 max-w-lg mx-auto">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <SearchIcon />
                            </div>
                            <input
                                type="text"
                                placeholder="Search for a resource (e.g., 'Police', 'Tax')"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            />
                        </div>
                    </div>
                </header>

                {/* --- Resource Grid --- */}
                {filteredResources.length > 0 ? (
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {filteredResources.map(category => (
                            <div key={category.category} className={`bg-gradient-to-br ${colorVariants[category.color]} rounded-xl shadow-md border hover:shadow-lg transition-shadow duration-300`}>
                                <div className="p-6">
                                    <div className="flex items-center space-x-4">
                                        <div className="flex-shrink-0 text-gray-700">{category.icon}</div>
                                        <h2 className="text-lg font-bold text-gray-800">{category.category}</h2>
                                    </div>
                                    <ul className="mt-4 space-y-3">
                                        {category.items.map(item => (
                                            <li key={item.title}>
                                                <a href={item.link} className="group flex items-center justify-between p-3 rounded-lg hover:bg-white/60 transition-colors" target="_blank" rel="noopener noreferrer">
                                                    <div>
                                                        <p className="font-semibold text-gray-700">{item.title}</p>
                                                        <p className="text-sm text-gray-600">{item.content}</p>
                                                    </div>
                                                    <span className="text-gray-400 group-hover:text-blue-600 transition-colors transform -translate-x-2 group-hover:translate-x-0 opacity-0 group-hover:opacity-100">
                                                        &rarr;
                                                    </span>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <QuestionMarkCircleIcon className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-lg font-medium text-gray-900">No Resources Found</h3>
                        <p className="mt-1 text-sm text-gray-500">Your search for "{searchTerm}" did not match any resources. Please try a different term.</p>
                        <button onClick={() => setSearchTerm('')} className="mt-6 bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                            Clear Search
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}

export default ResourcesPage;

