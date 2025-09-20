import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { createReport } from '../api'; // Adjust path if needed

// --- Icon Components (no changes) ---
const LocationMarkerIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>;
const UploadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>;
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-green-500 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const XCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>;
const SpinnerIcon = () => <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>;


function ReportIssuesPage() {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    urgency: 'medium',
    locationType: 'auto',
    locationValue: 'Detecting location...',
    contact: '', // Added contact field for email
  });
  const [attachments, setAttachments] = useState([]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleGetLocation = () => {
    setStatus('locating');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setFormData(prev => ({ ...prev, locationValue: `Lat: ${latitude.toFixed(5)}, Lon: ${longitude.toFixed(5)}` }));
        setStatus('idle');
      },
      () => {
        setErrors(prev => ({ ...prev, locationValue: "Could not get location. Please enter it manually." }));
        setFormData(prev => ({ ...prev, locationType: 'manual', locationValue: '' }));
        setStatus('idle');
      }
    );
  };

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    if (attachments.length + newFiles.length > 4) {
      setErrors(prev => ({ ...prev, attachments: "You can only upload a maximum of 4 files." }));
      return;
    }
    setAttachments(prev => [...prev, ...newFiles.filter(file => file.type.startsWith('image/'))]);
    setErrors(prev => ({ ...prev, attachments: null }));
  };

  const handleRemoveFile = (index) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "A brief, clear title is required.";
    if (!formData.category) newErrors.category = "Please select a category.";
    if (formData.description.length < 20) newErrors.description = "Description must be at least 20 characters long.";
    if (formData.locationType === 'manual' && !formData.locationValue.trim()) newErrors.locationValue = "Please enter a location or address.";
    if (attachments.length === 0) newErrors.attachments = "At least one photo attachment is required.";
    // Basic email validation for the optional contact field
    if (formData.contact && !/\S+@\S+\.\S+/.test(formData.contact)) {
        newErrors.contact = "Please enter a valid email address.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setStatus('submitting');

    const reportData = {
      title: formData.title,
      description: formData.description,
      reporterEmail: formData.contact || 'anonymous@civics-app.com', // Use contact or default
      category: formData.category,
      urgency: formData.urgency,
      location: formData.locationValue,
    };

    const result = await createReport(reportData);

    if (result.ok) {
        setStatus('success');
    } else {
      alert(`Error submitting report: ${result.error || 'Unknown error'}`);
      setStatus('idle');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center bg-white p-8 rounded-xl shadow-lg">
          <CheckCircleIcon />
          <h2 className="text-2xl font-bold text-gray-800 mt-4">Report Submitted!</h2>
          <p className="text-gray-600 mt-2">Thank you for helping improve our community. Your report has been received.</p>
          <button onClick={() => window.location.reload()} className="mt-6 w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
            Submit Another Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="relative p-1 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-xl">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="px-6 py-5">
              <h1 className="text-2xl font-bold text-gray-800">Report a Civic Issue</h1>
              <p className="text-sm text-gray-600 mt-1">Fill out the details below to submit your report.</p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6" noValidate>
              {/* --- Issue Details Section --- */}
              <div className="space-y-4">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700">Issue Title</label>
                  <input type="text" name="title" id="title" value={formData.title} onChange={handleInputChange} className={`w-full px-4 py-2 border ${errors.title ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-blue-500 focus:border-blue-500 transition`} placeholder="e.g., Large Pothole on Main Street" />
                  {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                </div>
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                  <select name="category" id="category" value={formData.category} onChange={handleInputChange} className={`w-full px-4 py-2 border ${errors.category ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-blue-500 focus:border-blue-500 transition`}>
                    <option value="" disabled>Select a category...</option>
                    <option value="road">Road & Pavement</option>
                    <option value="lighting">Street Lighting</option>
                    <option value="sanitation">Sanitation & Waste</option>
                    <option value="water">Water Supply</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Urgency Level</label>
                  <fieldset className="mt-2 flex space-x-4">
                    {['low', 'medium', 'high'].map(level => (
                      <label key={level} className={`flex-1 border rounded-lg p-3 flex items-center justify-center cursor-pointer ${formData.urgency === level ? 'bg-blue-50 border-blue-500' : 'border-gray-300'}`}>
                        <input type="radio" name="urgency" value={level} checked={formData.urgency === level} onChange={handleInputChange} className="sr-only" />
                        <span className="text-sm font-medium text-gray-900 capitalize">{level}</span>
                      </label>
                    ))}
                  </fieldset>
                </div>
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea name="description" id="description" rows="4" value={formData.description} onChange={handleInputChange} className={`w-full px-4 py-2 border ${errors.description ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-blue-500 focus:border-blue-500 transition`} placeholder="The pothole is about 2 feet wide and is in the northbound lane..."></textarea>
                  {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                </div>
              </div>

              {/* --- Location & Photos Section --- */}
              <div className="space-y-4 pt-6 border-t">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <div className="flex items-center space-x-4">
                    <label><input type="radio" name="locationType" value="auto" checked={formData.locationType === 'auto'} onChange={handleInputChange} className="mr-2 text-blue-600 focus:ring-blue-500" />Use Current Location</label>
                    <label><input type="radio" name="locationType" value="manual" checked={formData.locationType === 'manual'} onChange={handleInputChange} className="mr-2 text-blue-600 focus:ring-blue-500" />Enter Manually</label>
                  </div>
                  {formData.locationType === 'auto' ? (
                    <button type="button" onClick={handleGetLocation} className="mt-2 w-full bg-gray-100 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center">
                      <LocationMarkerIcon /> {status === 'locating' ? 'Detecting...' : formData.locationValue}
                    </button>
                  ) : (
                    <input type="text" name="locationValue" value={formData.locationValue} onChange={handleInputChange} className={`mt-2 w-full px-4 py-2 border ${errors.locationValue ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-blue-500 focus:border-blue-500 transition`} placeholder="Enter street address, intersection, or landmark" />
                  )}
                  {errors.locationValue && <p className="text-red-500 text-xs mt-1">{errors.locationValue}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Attachments (up to 4)</label>
                  <div onClick={() => fileInputRef.current.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); handleFileChange({ target: { files: e.dataTransfer.files } }); }} className={`relative border-2 border-dashed ${errors.attachments ? 'border-red-500' : 'border-gray-300'} rounded-lg p-6 text-center hover:border-blue-500 transition cursor-pointer`}>
                    <UploadIcon />
                    <p className="mt-2 text-sm text-gray-600">Drag & drop photos here, or click to select</p>
                    <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" multiple accept="image/png, image/jpeg" />
                  </div>
                  {errors.attachments && <p className="text-red-500 text-xs mt-1">{errors.attachments}</p>}
                  {attachments.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                      {attachments.map((file, index) => (
                        <div key={index} className="relative group">
                          <img src={URL.createObjectURL(file)} alt={file.name} className="w-full h-24 object-cover rounded-lg" />
                          <button type="button" onClick={() => handleRemoveFile(index)} className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"><XCircleIcon /></button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              {/* --- Contact Info & Submit Section --- */}
              <div className="space-y-4 pt-6 border-t">
                 <div>
                  <label htmlFor="contact" className="block text-sm font-medium text-gray-700">Your Email for Updates (Optional)</label>
                  <p className="text-xs text-gray-500 mb-1">If you provide an email, we'll send you status updates on your report.</p>
                  <input type="email" name="contact" id="contact" value={formData.contact} onChange={handleInputChange} className={`w-full px-4 py-2 border ${errors.contact ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-blue-500 focus:border-blue-500 transition`} placeholder="you@example.com" />
                   {errors.contact && <p className="text-red-500 text-xs mt-1">{errors.contact}</p>}
                </div>
                <button type="submit" disabled={status === 'submitting'} className="w-full bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition-colors disabled:bg-green-300 disabled:cursor-not-allowed flex items-center justify-center">
                  {status === 'submitting' && <SpinnerIcon />}
                  {status === 'submitting' ? 'Submitting...' : 'Submit Report'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportIssuesPage;