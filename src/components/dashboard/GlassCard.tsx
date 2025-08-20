import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export const GlassCard = ({ children, className, hover = true }: GlassCardProps) => {
  return (
    <div
      className={cn(
        "relative rounded-[20px] border border-glass-border backdrop-blur-glass",
        "bg-glass shadow-lg shadow-glass-shadow/10",
        hover && "transition-all duration-300 hover:shadow-xl hover:shadow-glass-glow/20 hover:bg-gradient-glow hover:border-primary/30",
        className
      )}
    >
      {children}
    </div>
  );
};