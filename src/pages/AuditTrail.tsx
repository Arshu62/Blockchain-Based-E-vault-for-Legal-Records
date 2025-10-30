import React, { useState } from 'react';
import { useAudit } from '../context/AuditContext';
import { getDemoUsers } from '../context/AuthContext';
import { Search, Filter, ClipboardList } from 'lucide-react';
import AuditTrailItem from '../components/AuditTrailItem';
import { AuditEvent } from '../types';

const AuditTrail: React.FC = () => {
  const { auditTrail } = useAudit();
  const users = getDemoUsers();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAction, setFilterAction] = useState<AuditEvent['action'] | 'all'>('all');
  
  const filteredAuditTrail = auditTrail
    .filter(event => {
      const matchesSearch = 
        event.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
        users.find(u => u.id === event.userId)?.name.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesAction = filterAction === 'all' || event.action === filterAction;
      
      return matchesSearch && matchesAction;
    })
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center mb-6">
        <ClipboardList className="h-8 w-8 text-indigo-600 mr-3" />
        <h1 className="text-3xl font-bold text-gray-800">Audit Trail</h1>
      </div>
      
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search audit events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Filter className="h-5 w-5 text-gray-400" />
          </div>
          <select
            value={filterAction}
            onChange={(e) => setFilterAction(e.target.value as AuditEvent['action'] | 'all')}
            className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
          >
            <option value="all">All Actions</option>
            <option value="upload">Upload</option>
            <option value="view">View</option>
            <option value="verify">Verify</option>
            <option value="share">Share</option>
            <option value="revoke">Revoke</option>
          </select>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <h2 className="font-semibold">Activity Log</h2>
          <p className="text-sm text-gray-600">Complete record of all actions in the system</p>
        </div>
        
        <div className="divide-y divide-gray-200">
          {filteredAuditTrail.length > 0 ? (
            filteredAuditTrail.map(event => (
              <AuditTrailItem key={event.id} event={event} users={users} />
            ))
          ) : (
            <div className="p-6 text-center text-gray-500">
              <ClipboardList className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-800 mb-2">No audit events found</h3>
              <p className="text-gray-600">
                {searchTerm || filterAction !== 'all' 
                  ? 'Try adjusting your search or filter criteria' 
                  : 'No activity has been recorded yet'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuditTrail;