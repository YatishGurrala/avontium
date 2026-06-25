import { User, BusinessApplication, LegalFormOrder, Document } from '../types';

// Storage Keys
const USERS_KEY = 'avontium_users';
const APPS_KEY = 'avontium_applications';
const ORDERS_KEY = 'avontium_form_orders';
const DOCS_KEY = 'avontium_documents';
const CURRENT_USER_KEY = 'avontium_current_user';

// Mock seed data
const DEFAULT_USERS: User[] = [
  {
    id: 'user-customer',
    name: 'Jane Doe',
    email: 'customer@demo.com',
    role: 'customer',
  },
  {
    id: 'user-admin',
    name: 'Admin Manager',
    email: 'admin@demo.com',
    role: 'admin',
  },
];

const DEFAULT_APPLICATIONS: BusinessApplication[] = [
  {
    id: 'app-uuid-1',
    userId: 'user-customer',
    applicationId: 'APP-TX-1001',
    state: 'Texas',
    entityType: 'LLC',
    businessName: 'BlueRidge Ventures LLC',
    businessPurpose: 'Real estate investment and property management consulting.',
    businessAddress: '1209 Cypress St, Austin, TX 78701',
    businessEmail: 'info@blueridgeventures.com',
    businessPhone: '512-555-0192',
    owners: [
      {
        fullName: 'Jane Doe',
        ownershipPercentage: 70,
        email: 'customer@demo.com',
        phone: '512-555-0192',
        address: '1209 Cypress St, Austin, TX 78701',
        role: 'Manager',
      },
      {
        fullName: 'Robert Chen',
        ownershipPercentage: 30,
        email: 'robert@blueridgeventures.com',
        phone: '512-555-0284',
        address: '404 Congress Ave, Austin, TX 78701',
        role: 'Member',
      },
    ],
    registeredAgentType: 'support',
    registeredAgentDetails: {},
    platformFee: 299,
    stateFilingFee: 300,
    totalEstimate: 599,
    status: 'Under Review',
    adminNotes: 'Checked business name availability in TX. Looks clear. Waiting for customer confirmation on address formatting.',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days ago
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'app-uuid-2',
    userId: 'user-customer',
    applicationId: 'APP-NC-1002',
    state: 'North Carolina',
    entityType: 'Corporation',
    businessName: 'Summit Technologies Inc.',
    businessPurpose: 'Software-as-a-service development and tech staffing.',
    businessAddress: '100 Fayetteville St, Raleigh, NC 27601',
    businessEmail: 'contact@summittech.io',
    businessPhone: '919-555-8321',
    owners: [
      {
        fullName: 'Jane Doe',
        ownershipPercentage: 100,
        email: 'customer@demo.com',
        phone: '919-555-8321',
        address: '100 Fayetteville St, Raleigh, NC 27601',
        role: 'Officer',
      },
    ],
    registeredAgentType: 'own',
    registeredAgentDetails: {
      fullName: 'North Carolina Registered Agent LLC',
      address: '224 Harrison Ave',
      city: 'Cary',
      state: 'NC',
      zip: '27511',
    },
    platformFee: 299,
    stateFilingFee: 125,
    totalEstimate: 424,
    status: 'Completed',
    adminNotes: 'Filing successfully completed with NC Secretary of State. Articles of Incorporation uploaded.',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
    updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const DEFAULT_ORDERS: LegalFormOrder[] = [
  {
    id: 'order-uuid-1',
    userId: 'user-customer',
    formType: 'operating_agreement',
    formTitle: 'Operating Agreement (BlueRidge Ventures LLC)',
    formData: {
      companyName: 'BlueRidge Ventures LLC',
      state: 'Texas',
      members: 'Jane Doe (70%), Robert Chen (30%)',
      managementType: 'Manager-managed',
      effectiveDate: '2026-06-25',
    },
    documentStatus: 'Ready',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-uuid-2',
    userId: 'user-customer',
    formType: 'nda',
    formTitle: 'Mutual Non-Disclosure Agreement',
    formData: {
      partyA: 'BlueRidge Ventures LLC',
      partyB: 'Apex Consulting Group',
      governingLaw: 'Texas',
      effectiveDate: '2026-06-24',
    },
    documentStatus: 'Ready',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const DEFAULT_DOCUMENTS: Document[] = [
  {
    id: 'doc-uuid-1',
    userId: 'user-customer',
    relatedType: 'legal_form',
    relatedId: 'order-uuid-1',
    documentName: 'Operating Agreement - BlueRidge Ventures LLC.pdf',
    generatedContent: `LIMITED LIABILITY COMPANY OPERATING AGREEMENT
FOR
BLUERIDGE VENTURES LLC

This Operating Agreement is entered into effective as of June 25, 2026, by and among the members: Jane Doe (70%), Robert Chen (30%).

1. FORMATION. The Members have formed a Limited Liability Company under the laws of the State of Texas.
2. MANAGEMENT. The Company shall be Manager-managed. The initial designated manager(s) shall be Jane Doe.
3. CAPITAL CONTRIBUTIONS. Members have contributed capital to the Company as set forth in the internal logs.
4. DISTRIBUTIONS. Profits and losses shall be distributed to the members in accordance with their ownership percentages.
5. GOVERNING LAW. This Agreement shall be governed by and construed in accordance with the laws of the State of Texas.

DISCLAIMER: This document is generated for POC/demo purposes only and is not legal advice.`,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'doc-uuid-2',
    userId: 'user-customer',
    relatedType: 'business_application',
    relatedId: 'app-uuid-2',
    documentName: 'Articles of Incorporation - Summit Technologies.pdf',
    generatedContent: `State of North Carolina
Department of the Secretary of State
ARTICLES OF INCORPORATION

Pursuant to Section 55D-20 of the General Statutes of North Carolina, the undersigned corporation does hereby submit these Articles:
1. NAME: Summit Technologies Inc.
2. SHARES: The corporation is authorized to issue 100,000 shares of common stock.
3. REGISTERED AGENT: North Carolina Registered Agent LLC, Cary, NC.
4. INCORPORATOR: Jane Doe.

STATUS: COMPLETED & FILED ON June 17, 2026.

DISCLAIMER: This document is generated for POC/demo purposes only and is not legal advice.`,
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Helper to check if running in browser
const isBrowser = () => typeof window !== 'undefined';

// Initial Seeding
export const initStorage = () => {
  if (!isBrowser()) return;

  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
  }
  if (!localStorage.getItem(APPS_KEY)) {
    localStorage.setItem(APPS_KEY, JSON.stringify(DEFAULT_APPLICATIONS));
  }
  if (!localStorage.getItem(ORDERS_KEY)) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(DEFAULT_ORDERS));
  }
  if (!localStorage.getItem(DOCS_KEY)) {
    localStorage.setItem(DOCS_KEY, JSON.stringify(DEFAULT_DOCUMENTS));
  }
  if (!localStorage.getItem(CURRENT_USER_KEY)) {
    // Default logged in user is customer for smooth initial load
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(DEFAULT_USERS[0]));
  }
};

// Database APIs
export const getUsers = (): User[] => {
  if (!isBrowser()) return DEFAULT_USERS;
  initStorage();
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
};

export const getApplications = (): BusinessApplication[] => {
  if (!isBrowser()) return DEFAULT_APPLICATIONS;
  initStorage();
  return JSON.parse(localStorage.getItem(APPS_KEY) || '[]');
};

export const getLegalFormOrders = (): LegalFormOrder[] => {
  if (!isBrowser()) return DEFAULT_ORDERS;
  initStorage();
  return JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
};

export const getDocuments = (): Document[] => {
  if (!isBrowser()) return DEFAULT_DOCUMENTS;
  initStorage();
  return JSON.parse(localStorage.getItem(DOCS_KEY) || '[]');
};

export const getCurrentUser = (): User | null => {
  if (!isBrowser()) return DEFAULT_USERS[0];
  initStorage();
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const setCurrentUser = (user: User | null) => {
  if (!isBrowser()) return;
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
  // Dispatch dynamic event to notify navbar/other listeners of change
  window.dispatchEvent(new Event('auth-change'));
};

export const saveApplication = (app: Omit<BusinessApplication, 'id' | 'applicationId' | 'createdAt' | 'updatedAt' | 'status'>): BusinessApplication => {
  const apps = getApplications();
  
  // Format user-facing Application ID
  const stateCode = app.state === 'North Carolina' ? 'NC' : app.state === 'Texas' ? 'TX' : 'NY';
  const stateApps = apps.filter(a => a.state === app.state);
  const serial = 1001 + stateApps.length;
  const applicationId = `APP-${stateCode}-${serial}`;

  const newApp: BusinessApplication = {
    ...app,
    id: `app-uuid-${Math.random().toString(36).substr(2, 9)}`,
    applicationId,
    status: 'Submitted',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  apps.unshift(newApp); // Newest first
  localStorage.setItem(APPS_KEY, JSON.stringify(apps));
  return newApp;
};

export const updateApplicationStatus = (id: string, status: BusinessApplication['status'], adminNotes?: string): BusinessApplication | null => {
  const apps = getApplications();
  const index = apps.findIndex(a => a.id === id);
  if (index === -1) return null;

  apps[index] = {
    ...apps[index],
    status,
    adminNotes: adminNotes !== undefined ? adminNotes : apps[index].adminNotes,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(APPS_KEY, JSON.stringify(apps));
  return apps[index];
};

export const saveLegalFormOrder = (order: Omit<LegalFormOrder, 'id' | 'createdAt'>): LegalFormOrder => {
  const orders = getLegalFormOrders();
  const newOrder: LegalFormOrder = {
    ...order,
    id: `order-uuid-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  };

  orders.unshift(newOrder);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  return newOrder;
};

export const saveDocument = (doc: Omit<Document, 'id' | 'createdAt'>): Document => {
  const docs = getDocuments();
  const newDoc: Document = {
    ...doc,
    id: `doc-uuid-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  };

  docs.unshift(newDoc);
  localStorage.setItem(DOCS_KEY, JSON.stringify(docs));
  return newDoc;
};

export const resetDatabase = () => {
  if (!isBrowser()) return;
  localStorage.removeItem(USERS_KEY);
  localStorage.removeItem(APPS_KEY);
  localStorage.removeItem(ORDERS_KEY);
  localStorage.removeItem(DOCS_KEY);
  localStorage.removeItem(CURRENT_USER_KEY);
  initStorage();
  window.dispatchEvent(new Event('auth-change'));
};
