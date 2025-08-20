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
      <div className="h-full flex flex-col">
        <div className="flex-1 min-h-0">
          <DashboardChart 
            data={data} 
            type="pie" 
            dataKey="value"
          />
        </div>
        <div className="mt-2 space-y-1.5 flex-shrink-0">
          {data.map((source) => (
            <div key={source.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div 
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0" 
                  style={{ backgroundColor: source.color }}
                />
                <span className="text-xs text-text-secondary truncate">{source.name}</span>
              </div>
              <span className="text-xs font-medium text-text-primary ml-2">
                {source.value.toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </ChartCard>
  );
};