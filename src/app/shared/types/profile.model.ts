export interface PersonalModel {
  fullname: string | null;
  nationalCode: string | null;
  phoneNumber: string | null;
  email: string | null;
  post: string | null;
  accountType: string | null;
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