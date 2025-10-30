import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, getDemoUsers } from '../context/AuthContext';
import { FileBox, Shield, Lock, Building2, UserCircle, Stethoscope, Scale, Truck, Plus } from 'lucide-react';
import { User, UserRole } from '../types';

const Login: React.FC = () => {
  const { login, addNewUser } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [showSignUp, setShowSignUp] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    role: 'manufacturer' as UserRole,
    organization: ''
  });

  const demoUsers = getDemoUsers();
  const filteredUsers = selectedRole === 'all' 
    ? demoUsers 
    : demoUsers.filter(user => user.role === selectedRole);

  const handleLogin = (userId: string) => {
    const user = demoUsers.find(user => user.id === userId);
    if (user) {
      login(user);
      navigate('/');
    }
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    const user = addNewUser(newUser);
    login(user);
    navigate('/');
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'manufacturer':
        return <Building2 className="h-5 w-5" />;
      case 'regulator':
        return <Scale className="h-5 w-5" />;
      case 'distributor':
        return <Truck className="h-5 w-5" />;
      case 'healthcare_provider':
        return <Stethoscope className="h-5 w-5" />;
      default:
        return <UserCircle className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-indigo-100 p-3 rounded-full">
              <FileBox className="h-12 w-12 text-indigo-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">MedChain Vault</h1>
          <p className="text-gray-600 mt-2">Secure blockchain-based e-vault for medical supply chain</p>
        </div>

        <div className="mb-6 flex items-center justify-center space-x-2 text-sm">
          <div className="flex items-center text-indigo-600">
            <Shield className="h-4 w-4 mr-1" />
            <span>Blockchain Secured</span>
          </div>
          <span className="text-gray-300">|</span>
          <div className="flex items-center text-indigo-600">
            <Lock className="h-4 w-4 mr-1" />
            <span>Immutable Records</span>
          </div>
        </div>

        {!showSignUp ? (
          <>
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Filter by Role
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Roles</option>
                <option value="manufacturer">Manufacturer</option>
                <option value="regulator">Regulator</option>
                <option value="distributor">Distributor</option>
                <option value="healthcare_provider">Healthcare Provider</option>
              </select>
            </div>

            <div className="space-y-3 mb-6">
              {filteredUsers.map(user => (
                <button
                  key={user.id}
                  onClick={() => handleLogin(user.id)}
                  className="w-full flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="bg-indigo-100 p-2 rounded-full mr-3">
                    {getRoleIcon(user.role)}
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-gray-800">{user.name}</div>
                    <div className="text-sm text-gray-500">
                      <span className="capitalize">{user.role.replace('_', ' ')}</span>
                      <span className="mx-1">•</span>
                      <span>{user.organization}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowSignUp(true)}
              className="w-full flex items-center justify-center p-3 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-600"
            >
              <Plus className="h-5 w-5 mr-2" />
              Sign Up New User
            </button>
          </>
        ) : (
          <form onSubmit={handleSignUp}>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={newUser.name}
                  onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Role
                </label>
                <select
                  required
                  value={newUser.role}
                  onChange={(e) => setNewUser(prev => ({ ...prev, role: e.target.value as UserRole }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="manufacturer">Manufacturer</option>
                  <option value="regulator">Regulator</option>
                  <option value="distributor">Distributor</option>
                  <option value="healthcare_provider">Healthcare Provider</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Organization
                </label>
                <input
                  type="text"
                  required
                  value={newUser.organization}
                  onChange={(e) => setNewUser(prev => ({ ...prev, organization: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter your organization name"
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowSignUp(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Back to Login
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                  Sign Up
                </button>
              </div>
            </div>
          </form>
        )}

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>This is a demo application. Select any user to explore the features.</p>
          <p className="mt-1">No real blockchain transactions are performed.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;