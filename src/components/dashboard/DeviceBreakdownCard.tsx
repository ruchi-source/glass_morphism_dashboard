import { GlassCard } from "./GlassCard";
import { Monitor, Smartphone, Tablet } from "lucide-react";

interface DeviceData {
  desktop: number;
  mobile: number;
  tablet: number;
}

interface DeviceBreakdownCardProps {
  data: DeviceData;
}

export const DeviceBreakdownCard = ({ data }: DeviceBreakdownCardProps) => {
  const total = data.desktop + data.mobile + data.tablet;
  
  const devices = [
    { name: "Desktop", value: data.desktop, icon: Monitor, percentage: (data.desktop / total) * 100 },
    { name: "Mobile", value: data.mobile, icon: Smartphone, percentage: (data.mobile / total) * 100 },
    { name: "Tablet", value: data.tablet, icon: Tablet, percentage: (data.tablet / total) * 100 },
  ];

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Device Breakdown</h3>
      <div className="space-y-4">
        {devices.map((device) => {
          const Icon = device.icon;
          return (
            <div key={device.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Icon className="h-4 w-4 text-primary" />
                <span className="text-text-secondary">{device.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-16 h-2 bg-glass rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-primary rounded-full"
                    style={{ width: `${device.percentage}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-text-primary w-12 text-right">
                  {device.percentage.toFixed(1)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
};