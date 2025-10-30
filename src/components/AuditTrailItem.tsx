import React from 'react';
import { AuditEvent, User } from '../types';
import { Clock, User as UserIcon, FileText, CheckCircle, Share2, XCircle } from 'lucide-react';

interface AuditTrailItemProps {
  event: AuditEvent;
  users: User[];
}

const AuditTrailItem: React.FC<AuditTrailItemProps> = ({ event, users }) => {
  const user = users.find(u => u.id === event.userId);
  
  const getActionIcon = () => {
    switch (event.action) {
      case 'upload':
        return <FileText className="h-5 w-5 text-blue-500" />;
      case 'view':
        return <UserIcon className="h-5 w-5 text-gray-500" />;
      case 'verify':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'share':
        return <Share2 className="h-5 w-5 text-indigo-500" />;
      case 'revoke':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getActionText = () => {
    switch (event.action) {
      case 'upload':
        return 'Uploaded document';
      case 'view':
        return 'Viewed document';
      case 'verify':
        return 'Verified document';
      case 'share':
        return 'Shared document';
      case 'revoke':
        return 'Revoked access';
      default:
        return 'Unknown action';
    }
  };

  return (
    <div className="flex items-start p-3 border-b border-gray-200 hover:bg-gray-50">
      <div className="mr-3">
        {getActionIcon()}
      </div>
      
      <div className="flex-1">
        <div className="flex justify-between">
          <span className="font-medium">{getActionText()}</span>
          <span className="text-sm text-gray-500">
            {new Date(event.timestamp).toLocaleString()}
          </span>
        </div>
        
        <p className="text-sm text-gray-600 mt-1">{event.details}</p>
        
        <div className="mt-2 flex items-center text-xs text-gray-500">
          <UserIcon className="h-3 w-3 mr-1" />
          <span>
            {user ? `${user.name} (${user.role.replace('_', ' ')})` : 'Unknown User'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AuditTrailItem;