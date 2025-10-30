import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FileBox, Truck, ClipboardList, UserCircle, LogOut } from 'lucide-react';

const Navbar: React.FC = () => {
  const { currentUser, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  return (
    <nav className="bg-indigo-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <FileBox className="h-8 w-8" />
              <span className="font-bold text-xl">MedChain Vault</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link to="/documents" className="flex items-center px-3 py-2 rounded hover:bg-indigo-600">
              <FileBox className="h-5 w-5 mr-1" />
              <span>Documents</span>
            </Link>
            
            <Link to="/supply-chain" className="flex items-center px-3 py-2 rounded hover:bg-indigo-600">
              <Truck className="h-5 w-5 mr-1" />
              <span>Supply Chain</span>
            </Link>
            
            <Link to="/audit" className="flex items-center px-3 py-2 rounded hover:bg-indigo-600">
              <ClipboardList className="h-5 w-5 mr-1" />
              <span>Audit Trail</span>
            </Link>
            
            <div className="border-l border-indigo-500 h-8 mx-2"></div>
            
            <div className="flex items-center px-3 py-2">
              <UserCircle className="h-5 w-5 mr-1" />
              <span>{currentUser?.name}</span>
              <span className="ml-2 text-xs bg-indigo-500 px-2 py-1 rounded-full">
                {currentUser?.role.replace('_', ' ')}
              </span>
            </div>
            
            <button 
              onClick={handleLogout}
              className="flex items-center px-3 py-2 rounded hover:bg-indigo-600"
            >
              <LogOut className="h-5 w-5 mr-1" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;