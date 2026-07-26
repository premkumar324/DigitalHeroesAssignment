import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Search, Loader2, LogOut, Download, Users, UserPlus, CheckCircle, Clock } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const AdminDashboard = () => {
  const [leads, setLeads] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Get token for auth header
  const getAuthHeader = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
  });

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/login');
  };

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const params = searchQuery ? { search: searchQuery } : {};
      const response = await axios.get(`${API_URL}/api/leads`, { 
        params,
        ...getAuthHeader() 
      });
      setLeads(response.data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to load leads.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchLeads();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const updateLeadStatus = async (id, newStatus) => {
    try {
      await axios.patch(`${API_URL}/api/leads/${id}`, { status: newStatus }, getAuthHeader());
      setLeads(leads.map(lead => lead.id === id ? { ...lead, status: newStatus } : lead));
    } catch (err) {
      console.error('Failed to update status', err);
      alert('Failed to update status');
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'New': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Contacted': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'Closed': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      default: return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  const exportToCSV = () => {
    const headers = ['Name,Email,Budget,Message,Date,Status'];
    const csvRows = leads.map(lead => {
      const message = lead.message.replace(/"/g, '""'); // escape quotes
      const date = new Date(lead.createdAt).toLocaleDateString();
      return `"${lead.name}","${lead.email}","${lead.budget}","${message}","${date}","${lead.status}"`;
    });
    
    const csvContent = headers.concat(csvRows).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'freelance_leads.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Avatar helper
  const getInitials = (name) => {
    if (!name) return 'U';
    return name.charAt(0).toUpperCase();
  };

  // Analytics Metrics
  const totalLeads = leads.length;
  const newLeads = leads.filter(l => l.status === 'New').length;
  const contactedLeads = leads.filter(l => l.status === 'Contacted').length;
  const closedLeads = leads.filter(l => l.status === 'Closed').length;

  return (
    <div className="min-h-screen bg-slate-950 p-6 md:p-12 relative overflow-hidden">
      {/* Deep Background Orbs for SaaS Depth */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[60%] rounded-full bg-indigo-600/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[50%] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-100">
              Pipeline <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Overview</span>
            </h1>
            <p className="text-slate-400 mt-2 font-medium">Manage and track your freelance inquiries</p>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-500" />
              </div>
              <input
                type="text"
                placeholder="Search inquiries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 border border-slate-700/50 rounded-xl bg-slate-900/40 backdrop-blur-md text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all shadow-inner"
              />
            </div>
            
            <button 
              onClick={exportToCSV}
              className="flex items-center gap-2 px-4 py-2.5 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 rounded-xl text-indigo-400 transition-colors shadow-sm"
              title="Export to CSV"
            >
              <Download className="w-4 h-4" />
              <span className="hidden md:inline font-medium">Export</span>
            </button>
            
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/50 hover:bg-slate-700/50 backdrop-blur-md border border-slate-700 rounded-xl text-slate-300 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline font-medium">Logout</span>
            </button>
          </div>
        </div>

        {/* Analytics Summary Cards (Glassmorphic) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10">
          <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 border-t-slate-600/50 rounded-2xl p-6 flex items-center gap-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300">
            <div className="p-3.5 bg-indigo-500/10 rounded-xl text-indigo-400 shadow-inner">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-400 font-medium mb-1">Total Inquiries</p>
              <h3 className="text-3xl font-bold text-slate-100 tracking-tight">{totalLeads}</h3>
            </div>
          </div>
          
          <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 border-t-slate-600/50 rounded-2xl p-6 flex items-center gap-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
            <div className="p-3.5 bg-blue-500/10 rounded-xl text-blue-400 shadow-inner">
              <UserPlus className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-400 font-medium mb-1">New Leads</p>
              <h3 className="text-3xl font-bold text-slate-100 tracking-tight">{newLeads}</h3>
            </div>
          </div>

          <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 border-t-slate-600/50 rounded-2xl p-6 flex items-center gap-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-yellow-500/10 transition-all duration-300">
            <div className="p-3.5 bg-yellow-500/10 rounded-xl text-yellow-400 shadow-inner">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-400 font-medium mb-1">In Progress</p>
              <h3 className="text-3xl font-bold text-slate-100 tracking-tight">{contactedLeads}</h3>
            </div>
          </div>

          <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 border-t-slate-600/50 rounded-2xl p-6 flex items-center gap-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300">
            <div className="p-3.5 bg-emerald-500/10 rounded-xl text-emerald-400 shadow-inner">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-400 font-medium mb-1">Closed Deals</p>
              <h3 className="text-3xl font-bold text-slate-100 tracking-tight">{closedLeads}</h3>
            </div>
          </div>
        </div>

        {/* Premium Data Table Container */}
        <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 border-t-slate-600/50 rounded-2xl overflow-hidden shadow-2xl">
          {error && (
            <div className="p-4 bg-red-500/10 text-red-400 text-center border-b border-red-500/20 text-sm font-medium">
              {error}
            </div>
          )}
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/40 border-b border-slate-700/50">
                  <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Client Profile</th>
                  <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Est. Budget</th>
                  <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Project Message</th>
                  <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Date Received</th>
                  <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Pipeline Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {loading ? (
                  <tr>
                    <td colSpan="5" className="px-8 py-20 text-center text-slate-500">
                      <div className="flex flex-col items-center justify-center">
                        <Loader2 className="h-10 w-10 animate-spin text-indigo-500 mb-4" />
                        <span className="font-medium">Syncing pipeline data...</span>
                      </div>
                    </td>
                  </tr>
                ) : leads.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-8 py-20 text-center text-slate-500">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-4">
                          <Search className="w-8 h-8 text-slate-600" />
                        </div>
                        <span className="font-medium text-lg text-slate-400">No inquiries found.</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-800/40 transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 flex items-center justify-center text-indigo-300 font-bold shadow-inner">
                            {getInitials(lead.name)}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-200">{lead.name}</div>
                            <div className="text-sm text-slate-500">{lead.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="px-3 py-1.5 rounded-md text-xs font-semibold bg-slate-800/50 text-slate-300 border border-slate-700/50">
                          {lead.budget}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-sm text-slate-400 max-w-sm truncate group-hover:text-slate-300 transition-colors" title={lead.message}>
                          {lead.message}
                        </p>
                      </td>
                      <td className="px-8 py-5 text-sm font-medium text-slate-400 whitespace-nowrap">
                        {new Date(lead.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </td>
                      <td className="px-8 py-5 text-right">
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                          className={`text-sm font-medium rounded-lg px-4 py-2 border appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors cursor-pointer text-center ${getStatusBadge(lead.status)}`}
                        >
                          <option value="New" className="bg-slate-900 text-slate-200">New Inquiry</option>
                          <option value="Contacted" className="bg-slate-900 text-slate-200">In Progress</option>
                          <option value="Closed" className="bg-slate-900 text-slate-200">Closed Deal</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
