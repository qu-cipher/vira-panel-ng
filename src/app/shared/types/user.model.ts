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
}

export enum UserRole {
  MODERATOR = 'MODERATOR',
  CONSUMER = 'CONSUMER'
}

export enum UserConsumerType {
  COMMON = 'COMMON',
  LEGAL = 'LEGAL'
}

export interface UserResponse {
  uuid: string;
  username: string;
  role: UserRole;
  consumerType: UserConsumerType;
  plan: UserPlan | null;
}
