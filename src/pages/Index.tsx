import { useState, useMemo, useEffect } from 'react';
import { Transaction, Category } from '@/types/transaction';
import { loadTransactions, saveTransactions, exportToCSV } from '@/lib/storage';
import { StatCard } from '@/components/StatCard';
import { TransactionForm } from '@/components/TransactionForm';
import { TransactionList } from '@/components/TransactionList';
import { FilterControls } from '@/components/FilterControls';
import { MonthlyChart } from '@/components/MonthlyChart';
import { Button } from '@/components/ui/button';
import { Wallet, TrendingUp, TrendingDown, Download } from 'lucide-react';
import { isWithinInterval } from 'date-fns';
import { DateRange } from 'react-day-picker';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const { toast } = useToast();

  // Load transactions on mount
  useEffect(() => {
    const loaded = loadTransactions();
    setTransactions(loaded);
  }, []);

  // Save transactions whenever they change
  useEffect(() => {
    if (transactions.length > 0) {
      saveTransactions(transactions);
    }
  }, [transactions]);

  const handleAddTransaction = (data: Omit<Transaction, 'id' | 'createdAt'>) => {
    const newTransaction: Transaction = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    setTransactions((prev) => [newTransaction, ...prev]);
    toast({
      title: 'Transaction added',
      description: `${data.type === 'income' ? 'Income' : 'Expense'} of $${data.amount.toFixed(2)} recorded.`,
    });
  };

  const handleUpdateTransaction = (data: Omit<Transaction, 'id' | 'createdAt'>) => {
    if (!editingTransaction) return;

    setTransactions((prev) =>
      prev.map((t) =>
        t.id === editingTransaction.id
          ? { ...data, id: t.id, createdAt: t.createdAt }
          : t
      )
    );
    setEditingTransaction(null);
    toast({
      title: 'Transaction updated',
      description: 'Your changes have been saved.',
    });
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    toast({
      title: 'Transaction deleted',
      description: 'The transaction has been removed.',
    });
  };

  const handleExport = () => {
    exportToCSV(filteredTransactions);
    toast({
      title: 'Export successful',
      description: 'Your transactions have been exported to CSV.',
    });
  };

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const categoryMatch =
        selectedCategory === 'all' || transaction.category === selectedCategory;

      const dateMatch =
        !dateRange?.from ||
        !dateRange?.to ||
        isWithinInterval(new Date(transaction.date), {
          start: dateRange.from,
          end: dateRange.to,
        });

      return categoryMatch && dateMatch;
    });
  }, [transactions, selectedCategory, dateRange]);

  // Calculate totals
  const { totalIncome, totalExpenses, balance } = useMemo(() => {
    const income = filteredTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = filteredTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome: income,
      totalExpenses: expenses,
      balance: income - expenses,
    };
  }, [filteredTransactions]);

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Expense Tracker</h1>
            <p className="text-muted-foreground">Track your income and expenses effortlessly</p>
          </div>
          <Button onClick={handleExport} variant="outline" disabled={filteredTransactions.length === 0}>
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </header>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            title="Balance"
            amount={balance}
            icon={Wallet}
            variant="primary"
          />
          <StatCard
            title="Total Income"
            amount={totalIncome}
            icon={TrendingUp}
            variant="success"
          />
          <StatCard
            title="Total Expenses"
            amount={totalExpenses}
            icon={TrendingDown}
            variant="destructive"
          />
        </div>

        {/* Transaction Form */}
        <TransactionForm
          onSubmit={editingTransaction ? handleUpdateTransaction : handleAddTransaction}
          initialData={editingTransaction || undefined}
          onCancel={editingTransaction ? () => setEditingTransaction(null) : undefined}
        />

        {/* Chart */}
        <MonthlyChart transactions={transactions} />

        {/* Filters */}
        <FilterControls
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
        />

        {/* Transaction List */}
        <div>
          <h2 className="mb-4 text-xl font-semibold">
            Recent Transactions
            {filteredTransactions.length > 0 && (
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                ({filteredTransactions.length})
              </span>
            )}
          </h2>
          <TransactionList
            transactions={filteredTransactions}
            onEdit={setEditingTransaction}
            onDelete={handleDeleteTransaction}
          />
        </div>
      </div>
    </div>
  );
};

export default Index;
