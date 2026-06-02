export type BailiffStatus = 'active' | 'suspended' | 'inactive';

export interface Bailiff {
  id: string;
  firstName: string;
  lastName: string;
  courtName: string;
  officeAddress: string;
  email: string;
  phone: string;
  status: BailiffStatus;
}

export type BailiffInput = Omit<Bailiff, 'id'>;

export const emptyBailiffInput: BailiffInput = {
  firstName: '',
  lastName: '',
  courtName: '',
  officeAddress: '',
  email: '',
  phone: '',
  status: 'active',
};
