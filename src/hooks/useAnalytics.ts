import { useQuery } from '@tanstack/react-query';

interface WebsiteAnalytics {
  pageLocation: string;
  totalUsers: string;
  screenPageViews: string;
  userEngagementDuration: string;
  sessions: string;
}

interface YouTubeAnalytics {
  videoId: string;
  durationSeconds: number;
  estimatedMinutesWatched: number;
  averageViewDuration: number;
  subscribersGained: number;
  viewCount: string;
  likeCount: string;
  dislikeCount: string;
  favoriteCount: string;
  commentCount: string;
}

interface AnalyticsResponse {
  website_analytics: Array<{
    json: WebsiteAnalytics;
    pairedItem: { item: number };
  }>;
  youtube_analytics?: Array<{
    json: YouTubeAnalytics;
    pairedItem: { item: number };
  }>;
}

const WEBHOOK_URL = 'https://camelliot.app.n8n.cloud/webhook-test/fed1d7c7-322f-409e-8fc1-cda9de4f493e';

const fetchAnalytics = async (): Promise<AnalyticsResponse[]> => {
  const response = await fetch(WEBHOOK_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch analytics data');
  }
  return response.json();
};

export const useAnalytics = () => {
  return useQuery({
    queryKey: ['analytics'],
    queryFn: fetchAnalytics,
    enabled: false, // Don't auto-fetch on mount
    retry: 2,
  });
};