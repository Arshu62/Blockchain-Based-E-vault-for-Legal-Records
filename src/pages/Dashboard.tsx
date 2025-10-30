import React from 'react';
import { Link } from 'react-router-dom';
import { useDocuments } from '../context/DocumentContext';
import { useSupplyChain } from '../context/SupplyChainContext';
import { useAuth } from '../context/AuthContext';
import { FileText, Truck, ClipboardList, Plus, ChevronRight } from 'lucide-react';
import DocumentCard from '../components/DocumentCard';
import SupplyChainItemCard from '../components/SupplyChainItemCard';

const Dashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const { getUserDocuments } = useDocuments();
  const { items } = useSupplyChain();
  
  const userDocuments = getUserDocuments();
  const recentDocuments = userDocuments.slice(0, 3);
  const recentItems = items.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome, {currentUser?.name}
        </h1>
        <p className="text-gray-600 mt-2">
          {currentUser?.organization} - {currentUser?.role.replace('_', ' ')}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg shadow-md p-6 text-white">
          <div className="flex items-center mb-4">
            <FileText className="h-8 w-8 mr-2" />
            <h2 className="text-xl font-semibold">Documents</h2>
          </div>
          <p className="text-3xl font-bold mb-2">{userDocuments.length}</p>
          <p className="text-blue-100 mb-4">Total documents in your vault</p>
          <Link 
            to="/documents" 
            className="flex items-center text-sm font-medium hover:underline"
          >
            View all documents
            <ChevronRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
        
        <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-lg shadow-md p-6 text-white">
          <div className="flex items-center mb-4">
            <Truck className="h-8 w-8 mr-2" />
            <h2 className="text-xl font-semibold">Supply Chain</h2>
          </div>
          <p className="text-3xl font-bold mb-2">{items.length}</p>
          <p className="text-green-100 mb-4">Items being tracked</p>
          <Link 
            to="/supply-chain" 
            className="flex items-center text-sm font-medium hover:underline"
          >
            View supply chain
            <ChevronRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg shadow-md p-6 text-white">
          <div className="flex items-center mb-4">
            <ClipboardList className="h-8 w-8 mr-2" />
            <h2 className="text-xl font-semibold">Audit Trail</h2>
          </div>
          <p className="text-purple-100 mb-4">Complete history of all activities</p>
          <Link 
            to="/audit" 
            className="flex items-center text-sm font-medium hover:underline"
          >
            View audit trail
            <ChevronRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </div>
      
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Recent Documents</h2>
          <Link 
            to="/documents/new" 
            className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Document
          </Link>
        </div>
        
        {recentDocuments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentDocuments.map(doc => (
              <DocumentCard key={doc.id} document={doc} />
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-800 mb-2">No documents yet</h3>
            <p className="text-gray-600 mb-4">Start by adding your first document to the vault</p>
            <Link 
              to="/documents/new" 
              className="inline-flex items-center bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Document
            </Link>
          </div>
        )}
      </div>
      
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Supply Chain Items</h2>
          <Link 
            to="/supply-chain/new" 
            className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Item
          </Link>
        </div>
        
        {recentItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentItems.map(item => (
              <SupplyChainItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <Truck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-800 mb-2">No supply chain items</h3>
            <p className="text-gray-600 mb-4">Start tracking items in your supply chain</p>
            <Link 
              to="/supply-chain/new" 
              className="inline-flex items-center bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Item
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;