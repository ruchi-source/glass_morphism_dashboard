import { useAnalytics } from "@/hooks/useAnalytics";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { DashboardChart } from "@/components/dashboard/DashboardChart";
import { GlassCard } from "@/components/dashboard/GlassCard";
import { Button } from "@/components/ui/button";
import { Loader2, Users, Eye, Clock, Play, ThumbsUp, MessageCircle, TrendingUp, RefreshCw } from "lucide-react";
import { useMemo } from "react";

const Dashboard = () => {
  const { data: analyticsData, isLoading, error, refetch } = useAnalytics();

  const processedData = useMemo(() => {
    if (!analyticsData || !analyticsData[0]) return null;

    const data = analyticsData[0];
    
    // Process website analytics
    const websiteMetrics = {
      totalUsers: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.totalUsers), 0),
      totalPageViews: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.screenPageViews), 0),
      totalSessions: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.sessions), 0),
      avgEngagement: data.website_analytics.reduce((sum, item) => sum + parseInt(item.json.userEngagementDuration), 0) / data.website_analytics.length,
    };

    // Process YouTube analytics (optional)
    const youtubeMetrics = data.youtube_analytics ? {
      totalViews: data.youtube_analytics.reduce((sum, item) => sum + parseInt(item.json.viewCount), 0),
      totalLikes: data.youtube_analytics.reduce((sum, item) => sum + parseInt(item.json.likeCount), 0),
      totalComments: data.youtube_analytics.reduce((sum, item) => sum + parseInt(item.json.commentCount), 0),
      totalSubscribers: data.youtube_analytics.reduce((sum, item) => sum + item.json.subscribersGained, 0),
      totalWatchTime: data.youtube_analytics.reduce((sum, item) => sum + item.json.estimatedMinutesWatched, 0),
    } : null;

    // Chart data
    const websiteChartData = data.website_analytics.slice(0, 6).map((item, index) => ({
      name: `Page ${index + 1}`,
      users: parseInt(item.json.totalUsers),
      views: parseInt(item.json.screenPageViews),
      sessions: parseInt(item.json.sessions),
    }));

    const youtubeChartData = data.youtube_analytics ? data.youtube_analytics.slice(0, 6).map((item, index) => ({
      name: `Video ${index + 1}`,
      views: parseInt(item.json.viewCount),
      likes: parseInt(item.json.likeCount),
      comments: parseInt(item.json.commentCount),
    })) : [];

    return {
      websiteMetrics,
      youtubeMetrics,
      websiteChartData,
      youtubeChartData,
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
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
          </div>
        </div>

        {/* YouTube Analytics - Only show if data exists */}
        {processedData.hasYouTubeData && processedData.youtubeMetrics && (
          <div>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">YouTube Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <MetricCard
                title="Total Views"
                value={processedData.youtubeMetrics.totalViews}
                icon={<Play className="h-4 w-4" />}
                trend={{ value: 22.1, isPositive: true }}
              />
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
                title="Watch Time"
                value={Math.round(processedData.youtubeMetrics.totalWatchTime / 60)}
                subtitle="hours"
                icon={<Clock className="h-4 w-4" />}
                trend={{ value: 25.6, isPositive: true }}
              />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChartCard title="Video Performance">
                <DashboardChart 
                  data={processedData.youtubeChartData} 
                  type="bar" 
                  dataKey="views"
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