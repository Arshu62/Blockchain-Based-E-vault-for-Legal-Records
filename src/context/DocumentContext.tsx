import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Document, DocumentType } from '../types';
import { useAuth } from './AuthContext';

interface DocumentContextType {
  documents: Document[];
  addDocument: (name: string, description: string, type: DocumentType) => void;
  getDocumentById: (id: string) => Document | undefined;
  verifyDocument: (id: string) => void;
  shareDocument: (documentId: string, userId: string) => void;
  revokeAccess: (documentId: string, userId: string) => void;
  getUserDocuments: () => Document[];
}

const DocumentContext = createContext<DocumentContextType | undefined>(undefined);

// Mock function to simulate blockchain hash generation
const generateHash = () => {
  return '0x' + Array.from({ length: 64 }, () => 
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
};

// Mock function to simulate blockchain transaction
const simulateBlockchainTransaction = async (hash: string): Promise<string> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  return '0x' + Array.from({ length: 64 }, () => 
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
};

export const DocumentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const { currentUser } = useAuth();

  useEffect(() => {
    // Load documents from localStorage
    const savedDocuments = localStorage.getItem('documents');
    if (savedDocuments) {
      setDocuments(JSON.parse(savedDocuments));
    } else {
      // Initialize with sample documents if none exist
      const sampleDocuments: Document[] = [
        {
          id: uuidv4(),
          name: 'FDA Certification',
          description: 'Official FDA certification for medical device XYZ-100',
          uploadDate: new Date().toISOString(),
          hash: generateHash(),
          txHash: generateHash(),
          status: 'verified',
          type: 'certification',
          owner: '1',
          accessList: ['1', '2']
        },
        {
          id: uuidv4(),
          name: 'Manufacturing Protocol',
          description: 'Standard operating procedure for manufacturing process',
          uploadDate: new Date().toISOString(),
          hash: generateHash(),
          txHash: generateHash(),
          status: 'verified',
          type: 'manufacturing',
          owner: '1',
          accessList: ['1', '3']
        },
        {
          id: uuidv4(),
          name: 'Quality Assurance Report',
          description: 'QA testing results for batch B-2023-45',
          uploadDate: new Date().toISOString(),
          hash: generateHash(),
          status: 'pending',
          type: 'quality',
          owner: '1',
          accessList: ['1']
        }
      ];
      setDocuments(sampleDocuments);
      localStorage.setItem('documents', JSON.stringify(sampleDocuments));
    }
  }, []);

  // Save documents to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('documents', JSON.stringify(documents));
  }, [documents]);

  const addDocument = async (name: string, description: string, type: DocumentType) => {
    if (!currentUser) return;
    
    const hash = generateHash();
    
    const newDocument: Document = {
      id: uuidv4(),
      name,
      description,
      uploadDate: new Date().toISOString(),
      hash,
      status: 'pending',
      type,
      owner: currentUser.id,
      accessList: [currentUser.id]
    };
    
    setDocuments(prev => [...prev, newDocument]);
    
    // Simulate blockchain verification
    try {
      const txHash = await simulateBlockchainTransaction(hash);
      setDocuments(prev => 
        prev.map(doc => 
          doc.id === newDocument.id 
            ? { ...doc, txHash, status: 'verified' } 
            : doc
        )
      );
    } catch (error) {
      console.error('Blockchain verification failed:', error);
    }
  };

  const getDocumentById = (id: string) => {
    return documents.find(doc => doc.id === id);
  };

  const verifyDocument = (id: string) => {
    setDocuments(prev => 
      prev.map(doc => 
        doc.id === id 
          ? { ...doc, status: 'verified', txHash: generateHash() } 
          : doc
      )
    );
  };

  const shareDocument = (documentId: string, userId: string) => {
    setDocuments(prev => 
      prev.map(doc => 
        doc.id === documentId && !doc.accessList.includes(userId)
          ? { ...doc, accessList: [...doc.accessList, userId] } 
          : doc
      )
    );
  };

  const revokeAccess = (documentId: string, userId: string) => {
    setDocuments(prev => 
      prev.map(doc => 
        doc.id === documentId
          ? { ...doc, accessList: doc.accessList.filter(id => id !== userId) } 
          : doc
      )
    );
  };

  const getUserDocuments = () => {
    if (!currentUser) return [];
    
    return documents.filter(doc => 
      doc.owner === currentUser.id || doc.accessList.includes(currentUser.id)
    );
  };

  return (
    <DocumentContext.Provider 
      value={{ 
        documents, 
        addDocument, 
        getDocumentById, 
        verifyDocument, 
        shareDocument, 
        revokeAccess,
        getUserDocuments
      }}
    >
      {children}
    </DocumentContext.Provider>
  );
};

export const useDocuments = (): DocumentContextType => {
  const context = useContext(DocumentContext);
  if (context === undefined) {
    throw new Error('useDocuments must be used within a DocumentProvider');
  }
  return context;
};