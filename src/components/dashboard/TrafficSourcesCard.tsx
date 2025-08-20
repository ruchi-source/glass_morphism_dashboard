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
      <div className="mt-4 grid grid-cols-2 gap-2">
        {data.map((source) => (
          <div key={source.name} className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: source.color }}
            />
            <span className="text-sm text-text-secondary">{source.name}</span>
            <span className="text-sm font-medium text-text-primary ml-auto">
              {source.value}%
            </span>
          </div>
        ))}
      </div>
    </ChartCard>
  );
};