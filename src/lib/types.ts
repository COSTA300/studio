import type { Timestamp } from 'firebase/firestore';

export type FinancialTransaction = {
  id: string;
  transactionDate: Timestamp;
  description: string;
  categoryId: string;
  amount: number;
  transactionType: 'income' | 'expense' | 'transfer';
  userId: string;
};

export type Invoice = {
  id: string;
  invoiceNumber: string;
  clientName: string;
  clientEmail: string;
  issueDate: string;
  dueDate: string;
  status: 'Paid' | 'Due' | 'Overdue';
  amount: number;
};
