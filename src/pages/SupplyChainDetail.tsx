import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSupplyChain } from '../context/SupplyChainContext';
import { useDocuments } from '../context/DocumentContext';
import { ArrowLeft, Package, Calendar, MapPin, Truck, Plus, FileText, ChevronRight } from 'lucide-react';
import { SupplyChainEvent } from '../types';

const SupplyChainDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getItemById, addItemEvent, updateItemStatus, linkDocumentToItem } = useSupplyChain();
  const { getUserDocuments } = useDocuments();

  const item = id ? getItemById(id) : null;
  const userDocuments = getUserDocuments();

  const [showEventModal, setShowEventModal] = useState(false);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [newEvent, setNewEvent] = useState<Omit<SupplyChainEvent, 'timestamp'>>({
    location: '',
    action: '',
    performedBy: '',
    temperature: undefined,
    humidity: undefined,
  });
  const [selectedDocumentId, setSelectedDocumentId] = useState('');

  if (!item) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Item Not Found</h1>
        <p className="text-gray-600 mb-6">The supply chain item you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate('/supply-chain')}
          className="flex items-center mx-auto bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Supply Chain
        </button>
      </div>
    );
  }

  const handleAddEvent = () => {
    if (newEvent.location && newEvent.action && newEvent.performedBy) {
      addItemEvent(item.id, { ...newEvent, timestamp: new Date().toISOString() });
      setShowEventModal(false);
      setNewEvent({
        location: '',
        action: '',
        performedBy: '',
        temperature: undefined,
        humidity: undefined,
      });
    }
  };

  const handleLinkDocument = () => {
    if (selectedDocumentId) {
      linkDocumentToItem(item.id, selectedDocumentId);
      setShowLinkModal(false);
      setSelectedDocumentId('');
    }
  };

  const handleStatusChange = (status: typeof item.status) => {
    updateItemStatus(item.id, status, item.currentLocation);
  };

  const statusColors: Record<string, string> = {
    manufactured: 'bg-blue-100 text-blue-800',
    in_transit: 'bg-yellow-100 text-yellow-800',
    delivered: 'bg-green-100 text-green-800',
    dispensed: 'bg-purple-100 text-purple-800',
    default: 'bg-gray-100 text-gray-800',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/supply-chain')}
        className="flex items-center text-indigo-600 hover:text-indigo-800 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to Supply Chain
      </button>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center">
            <Package className="h-8 w-8 text-indigo-600 mr-3" />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{item.name}</h1>
              <p className="text-gray-600">Batch: {item.batchNumber}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Item History</h2>
        <div className="relative">
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gray-200"></div>
          <div className="space-y-6">
            {item.history.map((event, index) => (
              <div key={index} className="flex">
                <div className="relative flex items-center justify-center flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full z-10 mr-4">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                </div>
                <div className="flex-1 bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium">{event.action}</h3>
                    <span className="text-sm text-gray-500">
                      {new Date(event.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Location: {event.location}</p>
                  <p className="text-sm text-gray-600">Performed by: {event.performedBy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupplyChainDetail;
