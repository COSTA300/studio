export type Transaction = {
  id: string;
  date: string;
  description: string;
  category: 'Groceries' | 'Utilities' | 'Rent' | 'Salary' | 'Freelance' | 'Entertainment' | 'Transfer';
  amount: number;
  type: 'income' | 'expense' | 'transfer';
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
