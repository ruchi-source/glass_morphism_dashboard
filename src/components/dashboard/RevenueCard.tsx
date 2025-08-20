import { GlassCard } from "./GlassCard";
import { DollarSign, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface RevenueData {
  revenue: number;
  cpm: number;
  rpm: number;
  growth: number;
}

interface RevenueCardProps {
  data: RevenueData;
}

export const RevenueCard = ({ data }: RevenueCardProps) => {
  const isPositive = data.growth >= 0;

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Revenue Analytics</h3>
        </div>
        <div className={cn(
          "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
          isPositive 
            ? "bg-green-500/10 text-green-600" 
            : "bg-red-500/10 text-red-600"
        )}>
          {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {isPositive ? "+" : ""}{data.growth.toFixed(1)}%
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-text-primary">${data.revenue.toFixed(2)}</p>
          <p className="text-sm text-text-secondary">Total Revenue</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-text-primary">${data.cpm.toFixed(2)}</p>
          <p className="text-sm text-text-secondary">CPM</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-text-primary">${data.rpm.toFixed(2)}</p>
          <p className="text-sm text-text-secondary">RPM</p>
        </div>
      </div>

      <div className="mt-4 p-3 bg-gradient-glow rounded-lg">
        <p className="text-sm text-text-secondary">
          Revenue has {isPositive ? 'increased' : 'decreased'} by{" "}
          <span className="font-medium text-text-primary">
            {Math.abs(data.growth).toFixed(1)}%
          </span>{" "}
          compared to last period.
        </p>
      </div>
    </GlassCard>
  );
};