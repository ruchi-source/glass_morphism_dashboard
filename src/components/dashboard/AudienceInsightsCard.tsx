import { GlassCard } from "./GlassCard";
import { Users, Globe, MapPin } from "lucide-react";

interface AudienceData {
  countries: string[];
  cities: string[];
  ageGroups: string[];
  genders: string[];
}

interface AudienceInsightsCardProps {
  data: AudienceData;
}

export const AudienceInsightsCard = ({ data }: AudienceInsightsCardProps) => {
  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Audience Insights</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Globe className="h-4 w-4 text-primary" />
            <h4 className="font-medium text-text-primary">Top Countries</h4>
          </div>
          <div className="space-y-2">
            {data.countries.slice(0, 5).map((country, index) => (
              <div key={country} className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">{country}</span>
                <span className="text-xs text-text-muted">#{index + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Users className="h-4 w-4 text-primary" />
            <h4 className="font-medium text-text-primary">Age Groups</h4>
          </div>
          <div className="space-y-2">
            {data.ageGroups.slice(0, 4).map((ageGroup, index) => (
              <div key={ageGroup} className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">{ageGroup}</span>
                <span className="text-xs text-text-muted">#{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-glass">
        <div className="flex items-center gap-2 mb-3">
          <Users className="h-4 w-4 text-primary" />
          <h4 className="font-medium text-text-primary">Gender Distribution</h4>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {data.genders.map((gender, index) => (
            <div key={index} className="text-sm text-text-secondary">
              {gender}
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
};