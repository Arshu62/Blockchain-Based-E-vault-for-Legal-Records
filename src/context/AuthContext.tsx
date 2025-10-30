import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  currentUser: User | null;
  login: (user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
  addNewUser: (user: Omit<User, 'id'>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Initial users list
const INITIAL_USERS: User[] = [
  {
    id: '1',
    name: 'Shaik Arshad',
    role: 'manufacturer',
    organization: 'MedTech Innovations'
  },
  {
    id: '2',
    name: 'R. Nani',
    role: 'regulator',
    organization: 'Health Authority'
  },
  {
    id: '3',
    name: 'V. Pramod',
    role: 'distributor',
    organization: 'Global Med Supplies'
  },
  {
    id: '4',
    name: 'K. Lokesh',
    role: 'healthcare_provider',
    organization: 'City Hospital'
  },
  {
    id: '5',
    name: 'S. Akbar',
    role: 'manufacturer',
    organization: 'PharmaTech Solutions'
  },
  {
    id: '6',
    name: 'David Chen',
    role: 'regulator',
    organization: 'Medical Device Authority'
  },
  {
    id: '7',
    name: 'Sarah Brown',
    role: 'distributor',
    organization: 'MedLogistics Inc.'
  },
  {
    id: '8',
    name: 'Emily Taylor',
    role: 'healthcare_provider',
    organization: 'Regional Medical Center'
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const savedUsers = localStorage.getItem('users');
    return savedUsers ? JSON.parse(savedUsers) : INITIAL_USERS;
  });
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  const login = (user: User) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
  };

  const addNewUser = (newUser: Omit<User, 'id'>) => {
    const user: User = {
      ...newUser,
      id: (users.length + 1).toString()
    };
    setUsers(prev => [...prev, user]);
    return user;
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, isAuthenticated, addNewUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const getDemoUsers = () => {
  const savedUsers = localStorage.getItem('users');
  return savedUsers ? JSON.parse(savedUsers) : INITIAL_USERS;
};