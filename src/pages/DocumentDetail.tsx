import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDocuments } from '../context/DocumentContext';
import { useAudit } from '../context/AuditContext';
import { getDemoUsers } from '../context/AuthContext';
import { FileText, Calendar, User, Share2, Trash2, ArrowLeft } from 'lucide-react';
import BlockchainVerification from '../components/BlockchainVerification';
import AuditTrailItem from '../components/AuditTrailItem';

const DocumentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getDocumentById, verifyDocument, shareDocument, revokeAccess } = useDocuments();
  const { getDocumentAuditTrail, addAuditEvent } = useAudit();
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState('');
  
  const document = getDocumentById(id || '');
  const auditTrail = getDocumentAuditTrail(id || '');
  const users = getDemoUsers();
  
  if (!document) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Document Not Found</h1>
        <p className="text-gray-600 mb-6">The document you're looking for doesn't exist or you don't have access to it.</p>
        <button
          onClick={() => navigate('/documents')}
          className="flex items-center mx-auto bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Documents
        </button>
      </div>
    );
  }

  const handleVerify = () => {
    if (document.status === 'pending') {
      verifyDocument(document.id);
      addAuditEvent(document.id, 'verify', 'Document verified on blockchain');
    }
  };

  const handleShare = () => {
    if (selectedUserId && !document.accessList.includes(selectedUserId)) {
      shareDocument(document.id, selectedUserId);
      addAuditEvent(
        document.id, 
        'share', 
        `Shared with ${users.find(u => u.id === selectedUserId)?.name || 'user'}`
      );
      setShowShareModal(false);
      setSelectedUserId('');
    }
  };

  const handleRevokeAccess = (userId: string) => {
    if (userId !== document.owner) {
      revokeAccess(document.id, userId);
      addAuditEvent(
        document.id, 
        'revoke', 
        `Revoked access for ${users.find(u => u.id === userId)?.name || 'user'}`
      );
    }
  };

  // Record view in audit trail
  React.useEffect(() => {
    addAuditEvent(document.id, 'view', 'Document viewed');
  }, [document.id]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/documents')}
        className="flex items-center text-indigo-600 hover:text-indigo-800 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to Documents
      </button>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center">
            <FileText className="h-8 w-8 text-indigo-600 mr-3" />
            <h1 className="text-2xl font-bold text-gray-800">{document.name}</h1>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => setShowShareModal(true)}
              className="flex items-center bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700 transition-colors text-sm"
            >
              <Share2 className="h-4 w-4 mr-1" />
              Share
            </button>
          </div>
        </div>
        
        <p className="text-gray-600 mb-4">{document.description}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-lg font-semibold mb-3">Document Information</h2>
            
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                <span className="text-gray-600">Uploaded: </span>
                <span className="ml-1 font-medium">
                  {new Date(document.uploadDate).toLocaleString()}
                </span>
              </div>
              
              <div className="flex items-center text-sm">
                <User className="h-4 w-4 text-gray-500 mr-2" />
                <span className="text-gray-600">Owner: </span>
                <span className="ml-1 font-medium">
                  {users.find(u => u.id === document.owner)?.name || 'Unknown'}
                </span>
              </div>
              
              <div className="text-sm">
                <span className="text-gray-600">Type: </span>
                <span className="ml-1 font-medium capitalize">
                  {document.type.replace('_', ' ')}
                </span>
              </div>
            </div>
            
            <h2 className="text-lg font-semibold mt-6 mb-3">Access Control</h2>
            
            <div className="space-y-2">
              {document.accessList.map(userId => {
                const user = users.find(u => u.id === userId);
                return (
                  <div key={userId} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <div>
                      <p className="font-medium">{user?.name || 'Unknown User'}</p>
                      <p className="text-xs text-gray-500">
                        {user?.role.replace('_', ' ')} at {user?.organization}
                      </p>
                    </div>
                    
                    {userId !== document.owner && (
                      <button
                        onClick={() => handleRevokeAccess(userId)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          
          <div>
            <BlockchainVerification document={document} />
            
            {document.status === 'pending' && (
              <button
                onClick={handleVerify}
                className="mt-4 w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                Verify on Blockchain
              </button>
            )}
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Audit Trail</h2>
        
        <div className="divide-y divide-gray-200">
          {auditTrail.length > 0 ? (
            auditTrail
              .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
              .map(event => (
                <AuditTrailItem key={event.id} event={event} users={users} />
              ))
          ) : (
            <p className="py-4 text-gray-500 text-center">No audit events recorded yet</p>
          )}
        </div>
      </div>
      
      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full">
            <h2 className="text-xl font-semibold mb-4">Share Document</h2>
            
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Select User
              </label>
              <select
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Select a user...</option>
                {users
                  .filter(user => !document.accessList.includes(user.id))
                  .map(user => (
                    <option key={user.id} value={user.id}>
                      {user.name} - {user.role.replace('_', ' ')} ({user.organization})
                    </option>
                  ))}
              </select>
            </div>
            
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowShareModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleShare}
                disabled={!selectedUserId}
                className={`px-4 py-2 rounded-md text-white ${
                  selectedUserId ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-indigo-300 cursor-not-allowed'
                }`}
              >
                Share
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentDetail;