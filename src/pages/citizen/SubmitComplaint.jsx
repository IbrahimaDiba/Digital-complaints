import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Upload, ChevronDown, AlertCircle, X } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const categories = [
  { value: 'pothole', label: 'Pothole / Road Damage', dept: 'Roads & Transport' },
  { value: 'sidewalk', label: 'Broken Sidewalk', dept: 'Roads & Transport' },
  { value: 'traffic', label: 'Traffic Light Issue', dept: 'Roads & Transport' },
  { value: 'trash', label: 'Missed Trash Pickup', dept: 'Waste Management' },
  { value: 'dumping', label: 'Illegal Dumping', dept: 'Waste Management' },
  { value: 'park', label: 'Broken Park Equipment', dept: 'Parks & Recreation' },
  { value: 'tree', label: 'Overgrown / Fallen Tree', dept: 'Parks & Recreation' },
  { value: 'water', label: 'Water Leak / Flood', dept: 'Water & Utilities' },
  { value: 'light', label: 'Streetlight Out', dept: 'Water & Utilities' },
  { value: 'noise', label: 'Noise Complaint', dept: 'Public Safety' },
  { value: 'graffiti', label: 'Vandalism / Graffiti', dept: 'Public Safety' },
];

const priorities = [
  { value: 'Low',      label: 'Low — Minor inconvenience',  color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
  { value: 'Medium',   label: 'Medium — Moderately urgent', color: 'text-amber-600 bg-amber-50 border-amber-200' },
  { value: 'High',     label: 'High — Needs prompt action', color: 'text-red-600 bg-red-50 border-red-200' },
];

export default function SubmitComplaint() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location_address, setLocationAddress] = useState('');
  const [category, setCategory] = useState('');
  
  const [priority, setPriority] = useState('Medium');
  const [dragOver, setDragOver] = useState(false);
  const [files, setFiles] = useState([]);

  const handleFiles = (newFiles) => {
    const validFiles = Array.from(newFiles).filter(file => file.type.startsWith('image/'));
    const filesWithPreviews = validFiles.map(file => Object.assign(file, {
      preview: URL.createObjectURL(file)
    }));
    setFiles(prev => [...prev, ...filesWithPreviews]);
  };

  const handleFileSelect = (e) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const removeFile = (index) => {
    setFiles(prev => {
      const copy = [...prev];
      URL.revokeObjectURL(copy[index].preview);
      copy.splice(index, 1);
      return copy;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Create request payload matching the schema
      await api.createRequest({
        title,
        description,
        priority,
        location_address,
        citizen_id: user?.profile?.id,
        // category_id is omitted for now unless we fetch real categories
      });
      setSuccess(true);
      setTimeout(() => navigate('/dashboard/citizen'), 2000);
    } catch (error) {
      console.error(error);
      alert("Failed to submit the request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto flex flex-col items-center justify-center py-24 text-center space-y-6 animate-fade-in-up">
        <div className="w-20 h-20 rounded-full bg-emerald-100 border-4 border-emerald-200 flex items-center justify-center">
          <svg className="w-10 h-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-black text-slate-900">Request Submitted!</h2>
        <p className="text-slate-500 text-lg">Your complaint has been received. You'll be notified as it progresses.</p>
        <div className="px-6 py-3 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold text-sm">
          Reference: REQ-2026-{Math.floor(Math.random() * 900) + 100}
        </div>
        <p className="text-sm text-slate-400">Redirecting to your dashboard…</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-all shadow-sm">
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-2xl font-black text-slate-900">Submit a Request</h1>
          <p className="text-slate-500 text-sm mt-0.5">Report a municipal issue in your neighborhood</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Category + Priority */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
            <h2 className="font-bold text-slate-900">Category</h2>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Issue Type</label>
              <div className="relative">
                <select required
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent pr-10 cursor-pointer">
                  <option value="">Select a category…</option>
                  {categories.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
            <h2 className="font-bold text-slate-900">Priority Level</h2>
            <div className="space-y-2">
              {priorities.map(p => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                    priority === p.value ? p.color : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}>
                  <span>{p.label}</span>
                  {priority === p.value && (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Title + Description */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
          <h2 className="font-bold text-slate-900">Details</h2>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="E.g., Large pothole blocking the road on Main St"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent focus:bg-white transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Description</label>
            <textarea
              required
              rows={5}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Please describe the issue in detail. Include how long it has been there, any safety hazards, and anything else that might help staff resolve it faster."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent focus:bg-white transition-all resize-none"
            />
          </div>
        </div>

        {/* Location */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
          <h2 className="font-bold text-slate-900">Location</h2>
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <MapPin size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                required
                value={location_address}
                onChange={e => setLocationAddress(e.target.value)}
                placeholder="Street address or cross streets"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent focus:bg-white transition-all"
              />
            </div>
            <button
              type="button"
              className="px-4 py-3 rounded-xl border border-indigo-200 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-2">
              <MapPin size={15} /> Use GPS
            </button>
          </div>
          <div className="h-36 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
            <div className="text-center text-slate-400">
              <MapPin size={28} className="mx-auto mb-2 text-slate-300" />
              <p className="text-sm">Map preview will appear here</p>
            </div>
          </div>
        </div>

        {/* Photo Upload */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Photo Evidence</h2>
            <span className="text-xs text-slate-400 font-medium">Optional</span>
          </div>
          {/* File input */}
          <input
            id="file-upload"
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={handleFileSelect}
          />

          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => {
              e.preventDefault();
              setDragOver(false);
              if (e.dataTransfer.files) {
                handleFiles(e.dataTransfer.files);
              }
            }}
            onClick={() => document.getElementById('file-upload').click()}
            className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
              dragOver ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
            }`}>
            <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
              <Upload size={24} className="text-slate-400" />
            </div>
            <p className="font-semibold text-slate-700 mb-1">Drop photos here or click to upload</p>
            <p className="text-sm text-slate-400">PNG, JPG, or HEIC · Max 10MB per file</p>
          </div>

          {/* Thumbnail list */}
          {files.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              {files.map((file, idx) => (
                <div key={idx} className="group relative rounded-xl border border-slate-200 overflow-hidden bg-slate-50 h-28 shadow-sm">
                  <img
                    src={file.preview}
                    alt={file.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(idx);
                      }}
                      className="p-1.5 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors shadow">
                      <X size={16} />
                    </button>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-2 text-white">
                    <p className="text-[10px] font-semibold truncate">{file.name}</p>
                    <p className="text-[9px] opacity-75">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-start gap-2 px-4 py-3 rounded-xl bg-amber-50 border border-amber-100">
            <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700 font-medium">Clear photos significantly speed up the resolution process. Please include photos that show the full extent of the issue.</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200 transition-all">
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0">
            {loading ? (
              <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Submitting…</>
            ) : 'Submit Request'}
          </button>
        </div>
      </form>
    </div>
  );
}
