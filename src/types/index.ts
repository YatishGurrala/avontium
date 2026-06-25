export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
}

export interface Owner {
  fullName: string;
  ownershipPercentage: number;
  email: string;
  phone: string;
  address: string;
  role: 'Member' | 'Manager' | 'Officer';
}

export interface RegisteredAgentDetails {
  fullName?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
}

export type ApplicationStatus = 'Submitted' | 'Under Review' | 'Filing In Progress' | 'Completed' | 'Rejected';

export interface BusinessApplication {
  id: string; // Internal UUID
  userId: string;
  applicationId: string; // User-facing ID (e.g. APP-TX-1002)
  state: 'North Carolina' | 'Texas' | 'New York';
  entityType: 'LLC' | 'Corporation';
  businessName: string;
  businessPurpose: string;
  businessAddress: string;
  businessEmail: string;
  businessPhone: string;
  owners: Owner[];
  registeredAgentType: 'own' | 'support';
  registeredAgentDetails: RegisteredAgentDetails;
  platformFee: number;
  stateFilingFee: number;
  agentFee?: number;
  totalEstimate: number;
  status: ApplicationStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LegalFormOrder {
  id: string;
  userId: string;
  formType: 'operating_agreement' | 'nda' | 'independent_contractor' | 'lease' | 'bill_of_sale' | 'employment';
  formTitle: string;
  formData: Record<string, string | number | boolean | null | undefined>;
  documentStatus: 'Draft' | 'Ready';
  createdAt: string;
}

export interface Document {
  id: string;
  userId: string;
  relatedType: 'business_application' | 'legal_form';
  relatedId: string;
  documentName: string;
  generatedContent: string; // The text content of the generated form or summary
  createdAt: string;
}
