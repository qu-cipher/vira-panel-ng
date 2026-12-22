export enum WhatYouGetIcon {
  POSITIVE = 'POSITIVE',
  NEGATIVE = 'NEGATIVE',
  TIME = 'TIME'
}

export interface WhatYouGet {
  icon: WhatYouGetIcon;
  description: string;
}

export interface Plan {
  uuid: string;
  name: string;
  description: string;
  monthlyPrice: number;
  maxDevices: number;
  maxMessages: number;
  whatYouGet: WhatYouGet[];
}

export interface UserPlan {
  plan: Plan;
  planActivation: string | null;  // Timestamp as ISO string
  planExpiration: string | null;  // Timestamp as ISO string
  period: PlanPeriod;
}

export enum UserRole {
  MODERATOR = 'MODERATOR',
  CONSUMER = 'CONSUMER'
}

export enum UserConsumerType {
  COMMON = 'COMMON',
  LEGAL = 'LEGAL'
}

export enum PlanPeriod {
    MONTHLY = 'MONTHLY',
    TWO_MONTHS = 'TWO_MONTHS',
    THREE_MONTHS = 'THREE_MONTHS',
    SIX_MONTHS = 'SIX_MONTHS',
    YEARLY = 'YEARLY'
}

export interface UserResponse {
  uuid: string;
  username: string;
  role: UserRole;
  consumerType: UserConsumerType;
  plan: UserPlan | null;
}

export interface UserProfile {
  fullname: string | null;
  nationalCode: string | null;
  phoneNumber: string | null;
  email: string | null;
  consumerType: UserConsumerType | null;
}

export interface LegalModel {
  companyName: string;
  nationalId: string;
  economicCode: string;
  registrationNumber: string;
  phone: string;
  postalCode: string;
  state: string | null;
  city: string | null;
  address: string;
  establishmentDoc: File | null;
}