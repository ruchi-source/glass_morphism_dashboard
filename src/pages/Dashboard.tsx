import { useAnalytics } from "@/hooks/useAnalytics";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { DashboardChart } from "@/components/dashboard/DashboardChart";
import { GlassCard } from "@/components/dashboard/GlassCard";
import { TrafficSourcesCard } from "@/components/dashboard/TrafficSourcesCard";
import { DeviceBreakdownCard } from "@/components/dashboard/DeviceBreakdownCard";
import { AudienceInsightsCard } from "@/components/dashboard/AudienceInsightsCard";
import { RevenueCard } from "@/components/dashboard/RevenueCard";
import { Button } from "@/components/ui/button";
import { 
  Loader2, Users, Eye, Clock, Play, ThumbsUp, MessageCircle, TrendingUp, RefreshCw,
  MousePointer, UserCheck, Share2, DollarSign, Target, Globe, Zap, BarChart3
} from "lucide-react";
import { useMemo } from "react";

const Dashboard = () => {
  const { data: analyticsData, isLoading, error, refetch } = useAnalytics();

  const processedData = useMemo(() => {
    if (!analyticsData) return null;

    const data = analyticsData;
    
    // Process website analytics
    const websiteMetrics = {
      totalUsers: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.totalUsers), 0),
      newUsers: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.newUsers), 0),
      returningUsers: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.returningUsers), 0),
      totalPageViews: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.screenPageViews), 0),
      totalSessions: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.sessions), 0),
      avgEngagement: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.userEngagementDuration), 0) / data.website_analytics.length,
      bounceRate: data.website_analytics.reduce((sum, item) => sum + parseFloat(item.json.bounceRate), 0) / data.website_analytics.length,
      conversionRate: data.website_analytics.reduce((sum, item) => sum + parseFloat(item.json.conversionRate), 0) / data.website_analytics.length,
      organicTraffic: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.organicTraffic), 0),
      directTraffic: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.directTraffic), 0),
      socialTraffic: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.socialTraffic), 0),
      referralTraffic: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.referralTraffic), 0),
    };

    // Process YouTube analytics (optional)
    const youtubeMetrics = data.youtube_analytics ? {
      totalViews: data.youtube_analytics.reduce((sum, item) => sum + parseInt(item.json.viewCount), 0),
      totalLikes: data.youtube_analytics.reduce((sum, item) => sum + parseInt(item.json.likeCount), 0),
      totalComments: data.youtube_analytics.reduce((sum, item) => sum + parseInt(item.json.commentCount), 0),
      totalShares: data.youtube_analytics.reduce((sum, item) => sum + parseInt(item.json.shareCount), 0),
      totalSubscribers: data.youtube_analytics.reduce((sum, item) => sum + item.json.subscribersGained, 0),
      totalWatchTime: data.youtube_analytics.reduce((sum, item) => sum + item.json.estimatedMinutesWatched, 0),
      avgRetention: data.youtube_analytics.reduce((sum, item) => sum + parseFloat(item.json.audienceRetention), 0) / data.youtube_analytics.length,
      totalRevenue: data.youtube_analytics.reduce((sum, item) => sum + parseFloat(item.json.revenue), 0),
      avgCPM: data.youtube_analytics.reduce((sum, item) => sum + parseFloat(item.json.cpm), 0) / data.youtube_analytics.length,
      avgRPM: data.youtube_analytics.reduce((sum, item) => sum + parseFloat(item.json.rpm), 0) / data.youtube_analytics.length,
      impressions: data.youtube_analytics.reduce((sum, item) => sum + parseInt(item.json.impressions), 0),
      ctr: data.youtube_analytics.reduce((sum, item) => sum + parseFloat(item.json.clickThroughRate), 0) / data.youtube_analytics.length,
    } : null;

    // Chart data
    const websiteChartData = data.website_analytics.slice(0, 6).map((item, index) => ({
      name: item.json.pageLocation.split('/').pop() || `Page ${index + 1}`,
      users: parseInt(item.json.totalUsers),
      views: parseInt(item.json.screenPageViews),
      sessions: parseInt(item.json.sessions),
      engagement: parseInt(item.json.userEngagementDuration),
    }));

    const youtubeChartData = data.youtube_analytics ? data.youtube_analytics.slice(0, 6).map((item) => ({
      name: item.json.videoTitle.substring(0, 20) + "...",
      views: parseInt(item.json.viewCount),
      likes: parseInt(item.json.likeCount),
      comments: parseInt(item.json.commentCount),
      retention: parseFloat(item.json.audienceRetention),
    })) : [];

    // Traffic sources data
    const totalTraffic = websiteMetrics.organicTraffic + websiteMetrics.directTraffic + websiteMetrics.socialTraffic + websiteMetrics.referralTraffic;
    const trafficSources = [
      { name: "Organic", value: (websiteMetrics.organicTraffic / totalTraffic) * 100, color: "#8b5cf6" },
      { name: "Direct", value: (websiteMetrics.directTraffic / totalTraffic) * 100, color: "#06b6d4" },
      { name: "Social", value: (websiteMetrics.socialTraffic / totalTraffic) * 100, color: "#f59e0b" },
      { name: "Referral", value: (websiteMetrics.referralTraffic / totalTraffic) * 100, color: "#10b981" },
    ];

    // Device breakdown data
    const deviceData = {
      desktop: Math.round(websiteMetrics.totalUsers * 0.45),
      mobile: Math.round(websiteMetrics.totalUsers * 0.42),
      tablet: Math.round(websiteMetrics.totalUsers * 0.13),
    };

    // Audience data
    const audienceData = {
      countries: data.youtube_analytics?.[0]?.json.topCountries || ["United States", "Canada", "United Kingdom", "Australia", "Germany"],
      cities: ["New York", "Los Angeles", "London", "Toronto", "Sydney"],
      ageGroups: data.youtube_analytics?.[0]?.json.topAgeGroups || ["25-34", "35-44", "18-24", "45-54"],
      genders: data.youtube_analytics?.[0]?.json.topGenders || ["Male: 62%", "Female: 38%"],
    };

    // Revenue data
    const revenueData = youtubeMetrics ? {
      revenue: youtubeMetrics.totalRevenue,
      cpm: youtubeMetrics.avgCPM,
      rpm: youtubeMetrics.avgRPM,
      growth: 15.4, // Mock growth percentage
    } : null;

    return {
      websiteMetrics,
      youtubeMetrics,
      websiteChartData,
      youtubeChartData,
      trafficSources,
      deviceData,
      audienceData,
      revenueData,
      hasYouTubeData: !!data.youtube_analytics,
    };
  }, [analyticsData]);

  const handleLoadData = () => {
    refetch();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-bg flex items-center justify-center">
        <GlassCard className="p-8">
          <div className="flex items-center gap-3">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <span className="text-text-primary">Loading analytics...</span>
          </div>
        </GlassCard>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-bg flex items-center justify-center">
        <GlassCard className="p-8">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-text-primary mb-2">Error Loading Data</h2>
            <p className="text-text-secondary">Unable to fetch analytics data. Please try again later.</p>
          </div>
        </GlassCard>
      </div>
    );
  }

  if (!processedData) {
    return (
      <div className="min-h-screen bg-gradient-bg p-6">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Header */}
          <GlassCard className="p-8 text-center">
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-text-primary mb-4">Analytics Dashboard</h1>
              <p className="text-lg text-text-secondary mb-6">
                Get real-time insights for your digital presence
              </p>
              <Button 
                onClick={handleLoadData}
                disabled={isLoading}
                size="lg"
                className="bg-gradient-primary hover:opacity-90 text-white px-8 py-3"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    Loading Data...
                  </>
                ) : (
                  <>
                    <RefreshCw className="h-5 w-5 mr-2" />
                    Load Analytics Data
                  </>
                )}
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-bg p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <GlassCard className="p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">Analytics Dashboard</h1>
              <p className="text-text-secondary">Real-time insights for your digital presence</p>
            </div>
            <Button 
              onClick={handleLoadData}
              disabled={isLoading}
              variant="outline"
              className="border-primary/30 hover:bg-gradient-glow"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              Refresh Data
            </Button>
          </div>
        </GlassCard>

        {/* Website Analytics */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-text-primary mb-4">Website Analytics</h2>
          
          {/* Primary Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <MetricCard
              title="Total Users"
              value={processedData.websiteMetrics.totalUsers}
              icon={<Users className="h-4 w-4" />}
              trend={{ value: 12.5, isPositive: true }}
            />
            <MetricCard
              title="Page Views"
              value={processedData.websiteMetrics.totalPageViews}
              icon={<Eye className="h-4 w-4" />}
              trend={{ value: 8.3, isPositive: true }}
            />
            <MetricCard
              title="Sessions"
              value={processedData.websiteMetrics.totalSessions}
              icon={<TrendingUp className="h-4 w-4" />}
              trend={{ value: 5.7, isPositive: true }}
            />
            <MetricCard
              title="Avg. Engagement"
              value={Math.round(processedData.websiteMetrics.avgEngagement)}
              subtitle="seconds"
              icon={<Clock className="h-4 w-4" />}
              trend={{ value: 15.2, isPositive: true }}
            />
          </div>

          {/* Secondary Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <MetricCard
              title="New Users"
              value={processedData.websiteMetrics.newUsers}
              icon={<UserCheck className="h-4 w-4" />}
              trend={{ value: 18.2, isPositive: true }}
            />
            <MetricCard
              title="Bounce Rate"
              value={processedData.websiteMetrics.bounceRate.toFixed(1)}
              subtitle="%"
              icon={<MousePointer className="h-4 w-4" />}
              trend={{ value: 2.8, isPositive: false }}
            />
            <MetricCard
              title="Conversion Rate"
              value={processedData.websiteMetrics.conversionRate.toFixed(1)}
              subtitle="%"
              icon={<Target className="h-4 w-4" />}
              trend={{ value: 6.4, isPositive: true }}
            />
            <MetricCard
              title="Returning Users"
              value={processedData.websiteMetrics.returningUsers}
              icon={<Users className="h-4 w-4" />}
              trend={{ value: 9.7, isPositive: true }}
            />
          </div>
          
          {/* Charts and Additional Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
            <ChartCard title="User Activity">
              <DashboardChart 
                data={processedData.websiteChartData} 
                type="bar" 
                dataKey="users"
              />
            </ChartCard>
            <ChartCard title="Page Views Trend">
              <DashboardChart 
                data={processedData.websiteChartData} 
                type="line" 
                dataKey="views"
              />
            </ChartCard>
            <TrafficSourcesCard data={processedData.trafficSources} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DeviceBreakdownCard data={processedData.deviceData} />
            <ChartCard title="Engagement Over Time">
              <DashboardChart 
                data={processedData.websiteChartData} 
                type="line" 
                dataKey="engagement"
              />
            </ChartCard>
          </div>
        </div>

        {/* YouTube Analytics - Only show if data exists */}
        {processedData.hasYouTubeData && processedData.youtubeMetrics && processedData.revenueData && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-text-primary mb-4">YouTube Analytics</h2>
            
            {/* Primary YouTube Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <MetricCard
                title="Total Views"
                value={processedData.youtubeMetrics.totalViews}
                icon={<Play className="h-4 w-4" />}
                trend={{ value: 22.1, isPositive: true }}
              />
              <MetricCard
                title="Watch Time"
                value={Math.round(processedData.youtubeMetrics.totalWatchTime / 60)}
                subtitle="hours"
                icon={<Clock className="h-4 w-4" />}
                trend={{ value: 25.6, isPositive: true }}
              />
              <MetricCard
                title="Subscribers Gained"
                value={processedData.youtubeMetrics.totalSubscribers}
                icon={<UserCheck className="h-4 w-4" />}
                trend={{ value: 31.8, isPositive: true }}
              />
              <MetricCard
                title="Avg. Retention"
                value={processedData.youtubeMetrics.avgRetention.toFixed(1)}
                subtitle="%"
                icon={<BarChart3 className="h-4 w-4" />}
                trend={{ value: 4.3, isPositive: true }}
              />
            </div>

            {/* Secondary YouTube Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <MetricCard
                title="Total Likes"
                value={processedData.youtubeMetrics.totalLikes}
                icon={<ThumbsUp className="h-4 w-4" />}
                trend={{ value: 18.9, isPositive: true }}
              />
              <MetricCard
                title="Comments"
                value={processedData.youtubeMetrics.totalComments}
                icon={<MessageCircle className="h-4 w-4" />}
                trend={{ value: 7.4, isPositive: true }}
              />
              <MetricCard
                title="Shares"
                value={processedData.youtubeMetrics.totalShares}
                icon={<Share2 className="h-4 w-4" />}
                trend={{ value: 14.7, isPositive: true }}
              />
              <MetricCard
                title="CTR"
                value={processedData.youtubeMetrics.ctr.toFixed(1)}
                subtitle="%"
                icon={<Target className="h-4 w-4" />}
                trend={{ value: 3.2, isPositive: true }}
              />
            </div>

            {/* Revenue Section */}
            <div className="mb-6">
              <RevenueCard data={processedData.revenueData} />
            </div>
            
            {/* Charts and Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
              <ChartCard title="Video Performance">
                <DashboardChart 
                  data={processedData.youtubeChartData} 
                  type="bar" 
                  dataKey="views"
                />
              </ChartCard>
              <ChartCard title="Audience Retention">
                <DashboardChart 
                  data={processedData.youtubeChartData} 
                  type="line" 
                  dataKey="retention"
                />
              </ChartCard>
              <ChartCard title="Engagement Distribution">
                <DashboardChart 
                  data={processedData.youtubeChartData.map(item => ({
                    name: item.name,
                    value: item.likes + item.comments
                  }))} 
                  type="pie" 
                  dataKey="value"
                />
              </ChartCard>
            </div>

            {/* Audience Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AudienceInsightsCard data={processedData.audienceData} />
              <ChartCard title="Impressions vs. Views">
                <DashboardChart 
                  data={[
                    { name: "Impressions", value: processedData.youtubeMetrics.impressions },
                    { name: "Views", value: processedData.youtubeMetrics.totalViews },
                  ]} 
                  type="bar" 
                  dataKey="value"
                />
              </ChartCard>
            </div>
          </div>
        )}

        {/* No YouTube Data Message */}
        {!processedData.hasYouTubeData && (
          <div className="mt-8">
            <GlassCard className="p-6 text-center">
              <h3 className="text-lg font-semibold text-text-primary mb-2">YouTube Analytics</h3>
              <p className="text-text-secondary">No YouTube analytics data available at the moment.</p>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;