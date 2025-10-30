export interface Document {
  id: string;
  name: string;
  description: string;
  uploadDate: string;
  hash: string;
  txHash?: string;
  status: 'pending' | 'verified' | 'rejected';
  type: DocumentType;
  owner: string;
  accessList: string[];
}

export type DocumentType = 
  | 'certification' 
  | 'compliance' 
  | 'shipping' 
  | 'manufacturing' 
  | 'quality' 
  | 'contract';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  organization: string;
}

export type UserRole = 
  | 'manufacturer' 
  | 'distributor' 
  | 'regulator' 
  | 'healthcare_provider';

export interface AuditEvent {
  id: string;
  documentId: string;
  userId: string;
  action: 'upload' | 'view' | 'verify' | 'share' | 'revoke';
  timestamp: string;
  details: string;
}

export interface SupplyChainItem {
  id: string;
  name: string;
  batchNumber: string;
  manufacturer: string;
  manufacturingDate: string;
  expiryDate: string;
  currentLocation: string;
  status: 'manufactured' | 'in_transit' | 'delivered' | 'dispensed';
  relatedDocuments: string[];
  history: SupplyChainEvent[];
}

export interface SupplyChainEvent {
  timestamp: string;
  location: string;
  action: string;
  performedBy: string;
  temperature?: number;
  humidity?: number;
}