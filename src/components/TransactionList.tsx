import { Transaction } from '@/types/transaction';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2, TrendingDown, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

export const TransactionList = ({ transactions, onEdit, onDelete }: TransactionListProps) => {
  if (transactions.length === 0) {
    return (
      <div className="rounded-xl border bg-card p-12 text-center">
        <p className="text-muted-foreground">No transactions yet. Add your first one above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="group flex items-center justify-between rounded-lg border bg-card p-4 transition-all duration-200 hover:shadow-md"
        >
          <div className="flex items-center gap-4">
            <div className={cn(
              'rounded-full p-2',
              transaction.type === 'income' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
            )}>
              {transaction.type === 'income' ? (
                <TrendingUp className="h-5 w-5" />
              ) : (
                <TrendingDown className="h-5 w-5" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold">{transaction.description || transaction.category}</p>
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                  {transaction.category}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {format(new Date(transaction.date), 'MMM d, yyyy')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <p className={cn(
              'text-lg font-bold',
              transaction.type === 'income' ? 'text-success' : 'text-destructive'
            )}>
              {transaction.type === 'income' ? '+' : '-'}$
              {transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(transaction)}
                aria-label="Edit transaction"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(transaction.id)}
                aria-label="Delete transaction"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
