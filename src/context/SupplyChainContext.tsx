import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { SupplyChainItem, SupplyChainEvent } from '../types';

interface SupplyChainContextType {
  items: SupplyChainItem[];
  addItem: (item: Omit<SupplyChainItem, 'id' | 'history'>) => void;
  getItemById: (id: string) => SupplyChainItem | undefined;
  updateItemStatus: (id: string, status: SupplyChainItem['status'], location: string) => void;
  addItemEvent: (id: string, event: Omit<SupplyChainEvent, 'timestamp'>) => void;
  linkDocumentToItem: (itemId: string, documentId: string) => void;
}

const SupplyChainContext = createContext<SupplyChainContextType | undefined>(undefined);

export const SupplyChainProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<SupplyChainItem[]>([]);

  useEffect(() => {
    // Load supply chain items from localStorage
    const savedItems = localStorage.getItem('supplyChainItems');
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    } else {
      // Initialize with sample items
      const sampleItems: SupplyChainItem[] = [
        {
          id: uuidv4(),
          name: 'Insulin Pen',
          batchNumber: 'INS-2023-001',
          manufacturer: 'MedTech Innovations',
          manufacturingDate: '2023-01-15',
          expiryDate: '2025-01-15',
          currentLocation: 'Manufacturing Facility, Boston',
          status: 'manufactured',
          relatedDocuments: ['1'],
          history: [
            {
              timestamp: '2023-01-15T08:30:00Z',
              location: 'Manufacturing Facility, Boston',
              action: 'Manufactured',
              performedBy: 'Production Team A',
              temperature: 22,
              humidity: 45
            }
          ]
        },
        {
          id: uuidv4(),
          name: 'Ventilator Model X200',
          batchNumber: 'VNT-2023-045',
          manufacturer: 'MedTech Innovations',
          manufacturingDate: '2023-02-20',
          expiryDate: '2028-02-20',
          currentLocation: 'Distribution Center, Chicago',
          status: 'in_transit',
          relatedDocuments: ['2'],
          history: [
            {
              timestamp: '2023-02-20T10:15:00Z',
              location: 'Manufacturing Facility, Boston',
              action: 'Manufactured',
              performedBy: 'Production Team B',
              temperature: 21,
              humidity: 40
            },
            {
              timestamp: '2023-02-25T14:30:00Z',
              location: 'Quality Control Lab, Boston',
              action: 'Quality Check Passed',
              performedBy: 'QA Team',
              temperature: 22,
              humidity: 45
            },
            {
              timestamp: '2023-03-01T09:45:00Z',
              location: 'Distribution Center, Chicago',
              action: 'Received at Distribution',
              performedBy: 'Logistics Team',
              temperature: 20,
              humidity: 50
            }
          ]
        }
      ];
      setItems(sampleItems);
      localStorage.setItem('supplyChainItems', JSON.stringify(sampleItems));
    }
  }, []);

  // Save items to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('supplyChainItems', JSON.stringify(items));
  }, [items]);

  const addItem = (item: Omit<SupplyChainItem, 'id' | 'history'>) => {
    const newItem: SupplyChainItem = {
      ...item,
      id: uuidv4(),
      history: [
        {
          timestamp: new Date().toISOString(),
          location: item.currentLocation,
          action: 'Created',
          performedBy: 'System'
        }
      ]
    };
    
    setItems(prev => [...prev, newItem]);
  };

  const getItemById = (id: string) => {
    return items.find(item => item.id === id);
  };

  const updateItemStatus = (id: string, status: SupplyChainItem['status'], location: string) => {
    setItems(prev => 
      prev.map(item => 
        item.id === id 
          ? { 
              ...item, 
              status, 
              currentLocation: location,
              history: [
                ...item.history,
                {
                  timestamp: new Date().toISOString(),
                  location,
                  action: `Status updated to ${status}`,
                  performedBy: 'System'
                }
              ]
            } 
          : item
      )
    );
  };

  const addItemEvent = (id: string, event: Omit<SupplyChainEvent, 'timestamp'>) => {
    setItems(prev => 
      prev.map(item => 
        item.id === id 
          ? { 
              ...item,
              currentLocation: event.location,
              history: [
                ...item.history,
                {
                  ...event,
                  timestamp: new Date().toISOString()
                }
              ]
            } 
          : item
      )
    );
  };

  const linkDocumentToItem = (itemId: string, documentId: string) => {
    setItems(prev => 
      prev.map(item => 
        item.id === itemId && !item.relatedDocuments.includes(documentId)
          ? { 
              ...item,
              relatedDocuments: [...item.relatedDocuments, documentId]
            } 
          : item
      )
    );
  };

  return (
    <SupplyChainContext.Provider 
      value={{ 
        items, 
        addItem, 
        getItemById, 
        updateItemStatus, 
        addItemEvent,
        linkDocumentToItem
      }}
    >
      {children}
    </SupplyChainContext.Provider>
  );
};

export const useSupplyChain = (): SupplyChainContextType => {
  const context = useContext(SupplyChainContext);
  if (context === undefined) {
    throw new Error('useSupplyChain must be used within a SupplyChainProvider');
  }
  return context;
};