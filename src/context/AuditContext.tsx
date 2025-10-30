import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { AuditEvent } from '../types';
import { useAuth } from './AuthContext';

interface AuditContextType {
  auditTrail: AuditEvent[];
  addAuditEvent: (documentId: string, action: AuditEvent['action'], details: string) => void;
  getDocumentAuditTrail: (documentId: string) => AuditEvent[];
}

const AuditContext = createContext<AuditContextType | undefined>(undefined);

export const AuditProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [auditTrail, setAuditTrail] = useState<AuditEvent[]>([]);
  const { currentUser } = useAuth();

  useEffect(() => {
    // Load audit trail from localStorage
    const savedAuditTrail = localStorage.getItem('auditTrail');
    if (savedAuditTrail) {
      setAuditTrail(JSON.parse(savedAuditTrail));
    } else {
      // Initialize with sample audit events
      const sampleAuditTrail: AuditEvent[] = [
        {
          id: uuidv4(),
          documentId: '1',
          userId: '1',
          action: 'upload',
          timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          details: 'Initial document upload'
        },
        {
          id: uuidv4(),
          documentId: '1',
          userId: '2',
          action: 'view',
          timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          details: 'Regulatory review'
        },
        {
          id: uuidv4(),
          documentId: '1',
          userId: '2',
          action: 'verify',
          timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
          details: 'Document verified by regulatory authority'
        }
      ];
      setAuditTrail(sampleAuditTrail);
      localStorage.setItem('auditTrail', JSON.stringify(sampleAuditTrail));
    }
  }, []);

  // Save audit trail to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('auditTrail', JSON.stringify(auditTrail));
  }, [auditTrail]);

  const addAuditEvent = (documentId: string, action: AuditEvent['action'], details: string) => {
    if (!currentUser) return;
    
    const newEvent: AuditEvent = {
      id: uuidv4(),
      documentId,
      userId: currentUser.id,
      action,
      timestamp: new Date().toISOString(),
      details
    };
    
    setAuditTrail(prev => [...prev, newEvent]);
  };

  const getDocumentAuditTrail = (documentId: string) => {
    return auditTrail.filter(event => event.documentId === documentId);
  };

  return (
    <AuditContext.Provider value={{ auditTrail, addAuditEvent, getDocumentAuditTrail }}>
      {children}
    </AuditContext.Provider>
  );
};

export const useAudit = (): AuditContextType => {
  const context = useContext(AuditContext);
  if (context === undefined) {
    throw new Error('useAudit must be used within an AuditProvider');
  }
  return context;
};