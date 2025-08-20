import { GlassCard } from "./GlassCard";
import { cn } from "@/lib/utils";

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const ChartCard = ({ title, children, className }: ChartCardProps) => {
  return (
    <GlassCard className={cn("p-4 sm:p-6", className)}>
      <h3 className="text-base sm:text-lg font-semibold text-text-primary mb-4">{title}</h3>
      <div className="h-48 sm:h-64">
        {children}
      </div>
    </GlassCard>
  );
};