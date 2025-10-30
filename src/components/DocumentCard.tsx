import React from 'react';
import { Link } from 'react-router-dom';
import { Document } from '../types';
import { FileText, CheckCircle, Clock, Users } from 'lucide-react';

interface DocumentCardProps {
  document: Document;
}

const DocumentCard: React.FC<DocumentCardProps> = ({ document }) => {
  const getStatusBadge = () => {
    switch (document.status) {
      case 'verified':
        return (
          <span className="flex items-center text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
            <CheckCircle className="h-3 w-3 mr-1" />
            Verified
          </span>
        );
      case 'rejected':
        return (
          <span className="flex items-center text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
            <CheckCircle className="h-3 w-3 mr-1" />
            Rejected
          </span>
        );
      case 'pending':
      default:
        return (
          <span className="flex items-center text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </span>
        );
    }
  };

  const getDocumentTypeColor = () => {
    switch (document.type) {
      case 'certification':
        return 'bg-blue-100 text-blue-800';
      case 'compliance':
        return 'bg-purple-100 text-purple-800';
      case 'shipping':
        return 'bg-green-100 text-green-800';
      case 'manufacturing':
        return 'bg-orange-100 text-orange-800';
      case 'quality':
        return 'bg-teal-100 text-teal-800';
      case 'contract':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Link to={`/documents/${document.id}`}>
      <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200 hover:shadow-lg transition-shadow duration-200">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center">
            <FileText className="h-5 w-5 text-indigo-600 mr-2" />
            <h3 className="font-semibold text-lg truncate">{document.name}</h3>
          </div>
          {getStatusBadge()}
        </div>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{document.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-3">
          <span className={`text-xs px-2 py-1 rounded-full ${getDocumentTypeColor()}`}>
            {document.type.replace('_', ' ')}
          </span>
          
          <span className="flex items-center text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
            <Users className="h-3 w-3 mr-1" />
            {document.accessList.length} users
          </span>
        </div>
        
        <div className="text-xs text-gray-500">
          Uploaded: {new Date(document.uploadDate).toLocaleDateString()}
        </div>
      </div>
    </Link>
  );
};

export default DocumentCard;