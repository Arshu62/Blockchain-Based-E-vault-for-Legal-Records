import React from 'react';
import { Link } from 'react-router-dom';
import { SupplyChainItem } from '../types';
import { Package, Calendar, MapPin, FileText } from 'lucide-react';

interface SupplyChainItemCardProps {
  item: SupplyChainItem;
}

const SupplyChainItemCard: React.FC<SupplyChainItemCardProps> = ({ item }) => {
  const getStatusBadge = () => {
    switch (item.status) {
      case 'manufactured':
        return (
          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
            Manufactured
          </span>
        );
      case 'in_transit':
        return (
          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
            In Transit
          </span>
        );
      case 'delivered':
        return (
          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
            Delivered
          </span>
        );
      case 'dispensed':
        return (
          <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
            Dispensed
          </span>
        );
      default:
        return (
          <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
            Unknown
          </span>
        );
    }
  };

  return (
    <Link to={`/supply-chain/${item.id}`}>
      <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200 hover:shadow-lg transition-shadow duration-200">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center">
            <Package className="h-5 w-5 text-indigo-600 mr-2" />
            <h3 className="font-semibold text-lg truncate">{item.name}</h3>
          </div>
          {getStatusBadge()}
        </div>
        
        <div className="text-gray-600 text-sm mb-3">
          <p><span className="font-medium">Batch:</span> {item.batchNumber}</p>
          <p><span className="font-medium">Manufacturer:</span> {item.manufacturer}</p>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-3">
          <div className="flex items-center text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
            <Calendar className="h-3 w-3 mr-1" />
            Exp: {new Date(item.expiryDate).toLocaleDateString()}
          </div>
          
          <div className="flex items-center text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
            <FileText className="h-3 w-3 mr-1" />
            {item.relatedDocuments.length} docs
          </div>
        </div>
        
        <div className="flex items-center text-xs text-gray-500">
          <MapPin className="h-3 w-3 mr-1" />
          {item.currentLocation}
        </div>
      </div>
    </Link>
  );
};

export default SupplyChainItemCard;