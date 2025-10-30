export type TransactionType = 'income' | 'expense';

export type Category = 
  | 'Food' 
  | 'Travel' 
  | 'Bills' 
  | 'Shopping' 
  | 'Entertainment' 
  | 'Health' 
  | 'Salary'
  | 'Freelance'
  | 'Investment'
  | 'Other';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: Category;
  description: string;
  date: string; // ISO date string
  createdAt: string;
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
}
