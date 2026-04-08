import Client from "../../../api";

const api = new Client();

export interface Fine {
  _id?: string;
  id?: string;
  memberId: string;
  memberName?: string;
  memberEmail?: string;
  memberPhone?: string;
  issueId?: string;
  bookId?: string;
  reason: string;
  amount: number;
  status: "pending" | "paid" | "UNPAID" | "PAID";
  paymentMethod?: string;
  referenceId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateFineData {
  memberId: string;
  bookId?: string;
  amount: number;
  reason: string;
}

export interface PayFineData {
  paymentMethod: "CASH" | "UPI" | "CARD";
  referenceId?: string;
}

export const getMemberFines = async (memberId: string): Promise<Fine[]> => {
  console.log('Fetching fines for member:', memberId);
  const response = await api.admin.payment.getMemberFines(memberId);
  console.log('Full API response:', response);
  console.log('Response data:', response.data);

  // Handle different response structures
  const fines = response.data?.data || response.data || [];
  console.log('Extracted fines:', fines);
  return fines;
};

export const getAllSystemFines = async (): Promise<Fine[]> => {
  console.log('Fetching all system fines');
  const response = await api.admin.payment.getAllFines();
  console.log('Full API response (All):', response);
  const fines = response.data?.data || response.data || [];
  return fines;
};

export const createFine = async (data: CreateFineData): Promise<Fine> => {
  const response = await api.admin.payment.createFine(data);
  return response.data?.data || response.data;
};

export const payFine = async (fineId: string, data: PayFineData): Promise<void> => {
  await api.admin.payment.payFine(fineId, data);
};
