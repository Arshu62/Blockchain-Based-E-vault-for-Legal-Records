import React from 'react';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import { Document } from '../types';

interface BlockchainVerificationProps {
  document: Document;
}

const BlockchainVerification: React.FC<BlockchainVerificationProps> = ({ document }) => {
  const getStatusIcon = () => {
    switch (document.status) {
      case 'verified':
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-6 w-6 text-red-500" />;
      case 'pending':
      default:
        return <Clock className="h-6 w-6 text-yellow-500" />;
    }
  };

  const getStatusText = () => {
    switch (document.status) {
      case 'verified':
        return 'Verified on Blockchain';
      case 'rejected':
        return 'Verification Failed';
      case 'pending':
      default:
        return 'Verification Pending';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
      <h3 className="text-lg font-semibold mb-3">Blockchain Verification</h3>
      
      <div className="flex items-center mb-4">
        {getStatusIcon()}
        <span className="ml-2 font-medium">{getStatusText()}</span>
      </div>
      
      <div className="space-y-3 text-sm">
        <div>
          <p className="text-gray-600">Document Hash:</p>
          <p className="font-mono bg-gray-100 p-2 rounded overflow-x-auto text-xs">
            {document.hash}
          </p>
        </div>
        
        {document.txHash && (
          <div>
            <p className="text-gray-600">Transaction Hash:</p>
            <p className="font-mono bg-gray-100 p-2 rounded overflow-x-auto text-xs">
              {document.txHash}
            </p>
          </div>
        )}
        
        <div>
          <p className="text-gray-600">Timestamp:</p>
          <p>{new Date(document.uploadDate).toLocaleString()}</p>
        </div>
      </div>
      
      {document.status === 'verified' && (
        <div className="mt-4 text-center">
          <a 
            href={`https://etherscan.io/tx/${document.txHash}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-indigo-600 hover:text-indigo-800 text-sm"
          >
            View on Blockchain Explorer
          </a>
        </div>
      )}
    </div>
  );
};

export default BlockchainVerification;