
export type UserRole = 'CANDIDATE' | 'ADMIN' | 'EMPLOYER';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  cvUrl?: string;
  profileComplete: number; // 0 to 100
  companyName?: string;
}

export interface Vacancy {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  industry: string;
  location: string;
  type: string;
  positions: number;
  experience: string;
  salary?: string;
  description: string;
  status: 'ACTIVE' | 'CLOSED' | 'DRAFT';
  createdAt: string;
}

export interface CandidateProfile {
  personal: {
    fullName: string;
    gender?: string;
    dob?: string;
    nationality: string;
    location: string;
    preferredLocation: string;
    phone: string;
    email: string;
  };
  education: {
    id: string;
    qualification: string;
    field: string;
    institution: string;
    year: string;
  }[];
  experience: {
    id: string;
    title: string;
    company: string;
    years: number;
    industry: string;
  }[];
  skills: string[];
}

export enum ServiceStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED',
  COMPLETED = 'COMPLETED'
}

export interface ServiceRequest {
  id: string;
  userId: string;
  serviceType: string;
  amount: number;
  status: ServiceStatus;
  paymentProofUrl?: string;
  createdAt: string;
}

export interface VisaApplication {
  id: string;
  userId: string;
  visaType: string;
  status: string;
  documents: { id: string; name: string; url: string; status: 'PENDING' | 'APPROVED' | 'REJECTED' }[];
  paymentStatus: ServiceStatus;
}
