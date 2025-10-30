import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  amount: number;
  icon: LucideIcon;
  variant: 'primary' | 'success' | 'destructive';
  trend?: string;
}

export const StatCard = ({ title, amount, icon: Icon, variant, trend }: StatCardProps) => {
  const variantStyles = {
    primary: 'bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20',
    success: 'bg-gradient-to-br from-success/10 to-success/5 border-success/20',
    destructive: 'bg-gradient-to-br from-destructive/10 to-destructive/5 border-destructive/20',
  };

  const iconStyles = {
    primary: 'text-primary',
    success: 'text-success',
    destructive: 'text-destructive',
  };

  return (
    <div className={cn(
      'rounded-xl border p-6 transition-all duration-300 hover:shadow-lg',
      variantStyles[variant]
    )}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight">
            ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          {trend && (
            <p className="mt-1 text-xs text-muted-foreground">{trend}</p>
          )}
        </div>
        <div className={cn('rounded-full p-3', iconStyles[variant], 'bg-card')}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
};
