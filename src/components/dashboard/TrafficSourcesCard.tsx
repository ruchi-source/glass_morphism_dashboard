import { ChartCard } from "./ChartCard";
import { DashboardChart } from "./DashboardChart";

interface TrafficSource {
  name: string;
  value: number;
  color: string;
}

interface TrafficSourcesCardProps {
  data: TrafficSource[];
}

export const TrafficSourcesCard = ({ data }: TrafficSourcesCardProps) => {
  return (
    <ChartCard title="Traffic Sources">
      <DashboardChart 
        data={data} 
        type="pie" 
        dataKey="value"
      />
      <div className="mt-6 space-y-3">
        {data.map((source) => (
          <div key={source.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div 
                className="w-3 h-3 rounded-full flex-shrink-0" 
                style={{ backgroundColor: source.color }}
              />
              <span className="text-sm text-text-secondary truncate">{source.name}</span>
            </div>
            <span className="text-sm font-semibold text-text-primary">
              {source.value}%
            </span>
          </div>
        ))}
      </div>
    </ChartCard>
  );
};