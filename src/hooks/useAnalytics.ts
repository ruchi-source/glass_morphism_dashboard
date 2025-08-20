import { useQuery } from '@tanstack/react-query';

interface WebsiteAnalytics {
  pageLocation: string;
  totalUsers: string;
  screenPageViews: string;
  userEngagementDuration: string;
  sessions: string;
  bounceRate: string;
  newUsers: string;
  returningUsers: string;
  avgSessionDuration: string;
  pageViewsPerSession: string;
  conversionRate: string;
  organicTraffic: string;
  directTraffic: string;
  socialTraffic: string;
  referralTraffic: string;
  country: string;
  city: string;
  deviceCategory: string;
  operatingSystem: string;
  browser: string;
}

interface YouTubeAnalytics {
  videoId: string;
  videoTitle: string;
  durationSeconds: number;
  estimatedMinutesWatched: number;
  averageViewDuration: number;
  subscribersGained: number;
  subscribersLost: number;
  viewCount: string;
  likeCount: string;
  dislikeCount: string;
  favoriteCount: string;
  commentCount: string;
  shareCount: string;
  impressions: string;
  clickThroughRate: string;
  audienceRetention: string;
  revenue: string;
  cpm: string;
  rpm: string;
  topCountries: string[];
  topAgeGroups: string[];
  topGenders: string[];
  trafficSources: {
    search: string;
    suggested: string;
    external: string;
    direct: string;
  };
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

const WEBHOOK_URL = 'https://camelliot.app.n8n.cloud/webhook/fed1d7c7-322f-409e-8fc1-cda9de4f493e';

const generateMockAnalytics = (): AnalyticsResponse => {
  return {
    website_analytics: [
      {
        json: {
          pageLocation: "https://example.com/home",
          totalUsers: "48573",
          screenPageViews: "127456",
          userEngagementDuration: "185",
          sessions: "52847",
          bounceRate: "42.3",
          newUsers: "31245",
          returningUsers: "17328",
          avgSessionDuration: "00:03:25",
          pageViewsPerSession: "2.41",
          conversionRate: "3.8",
          organicTraffic: "35240",
          directTraffic: "8456",
          socialTraffic: "5673",
          referralTraffic: "3478",
          country: "United States",
          city: "New York",
          deviceCategory: "desktop",
          operatingSystem: "Windows",
          browser: "Chrome"
        },
        pairedItem: { item: 0 }
      },
      {
        json: {
          pageLocation: "https://example.com/products",
          totalUsers: "32145",
          screenPageViews: "98234",
          userEngagementDuration: "267",
          sessions: "38975",
          bounceRate: "38.7",
          newUsers: "19876",
          returningUsers: "12269",
          avgSessionDuration: "00:04:12",
          pageViewsPerSession: "2.52",
          conversionRate: "5.2",
          organicTraffic: "24567",
          directTraffic: "6789",
          socialTraffic: "4321",
          referralTraffic: "2498",
          country: "Canada",
          city: "Toronto",
          deviceCategory: "mobile",
          operatingSystem: "iOS",
          browser: "Safari"
        },
        pairedItem: { item: 1 }
      },
      {
        json: {
          pageLocation: "https://example.com/about",
          totalUsers: "18934",
          screenPageViews: "45678",
          userEngagementDuration: "298",
          sessions: "22156",
          bounceRate: "35.1",
          newUsers: "11234",
          returningUsers: "7700",
          avgSessionDuration: "00:05:18",
          pageViewsPerSession: "2.06",
          conversionRate: "2.1",
          organicTraffic: "14567",
          directTraffic: "3456",
          socialTraffic: "2345",
          referralTraffic: "1566",
          country: "United Kingdom",
          city: "London",
          deviceCategory: "tablet",
          operatingSystem: "Android",
          browser: "Chrome"
        },
        pairedItem: { item: 2 }
      }
    ],
    youtube_analytics: [
      {
        json: {
          videoId: "dQw4w9WgXcQ",
          videoTitle: "Complete Analytics Tutorial 2024",
          durationSeconds: 847,
          estimatedMinutesWatched: 125340,
          averageViewDuration: 324,
          subscribersGained: 1247,
          subscribersLost: 89,
          viewCount: "245670",
          likeCount: "18934",
          dislikeCount: "234",
          favoriteCount: "567",
          commentCount: "2847",
          shareCount: "1456",
          impressions: "1250000",
          clickThroughRate: "12.8",
          audienceRetention: "78.5",
          revenue: "3247.89",
          cpm: "2.45",
          rpm: "1.87",
          topCountries: ["US", "CA", "GB", "AU", "DE"],
          topAgeGroups: ["25-34", "35-44", "18-24", "45-54"],
          topGenders: ["Male: 62%", "Female: 38%"],
          trafficSources: {
            search: "45.2",
            suggested: "32.1",
            external: "12.7",
            direct: "10.0"
          }
        },
        pairedItem: { item: 0 }
      },
      {
        json: {
          videoId: "abc123def456",
          videoTitle: "Advanced Data Visualization",
          durationSeconds: 623,
          estimatedMinutesWatched: 89760,
          averageViewDuration: 287,
          subscribersGained: 834,
          subscribersLost: 45,
          viewCount: "156789",
          likeCount: "12456",
          dislikeCount: "178",
          favoriteCount: "389",
          commentCount: "1567",
          shareCount: "890",
          impressions: "890000",
          clickThroughRate: "14.2",
          audienceRetention: "82.1",
          revenue: "2156.34",
          cpm: "2.78",
          rpm: "2.01",
          topCountries: ["US", "IN", "GB", "CA", "AU"],
          topAgeGroups: ["25-34", "18-24", "35-44", "45-54"],
          topGenders: ["Male: 68%", "Female: 32%"],
          trafficSources: {
            search: "52.8",
            suggested: "28.4",
            external: "10.3",
            direct: "8.5"
          }
        },
        pairedItem: { item: 1 }
      }
    ]
  };
};

const fetchAnalytics = async (): Promise<AnalyticsResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  return generateMockAnalytics();
};

export const useAnalytics = () => {
  return useQuery({
    queryKey: ['analytics'],
    queryFn: fetchAnalytics,
    enabled: false, // Don't auto-fetch on mount
    retry: 2,
  });
};