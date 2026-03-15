import axios from 'axios';
import type { AnalyticsData } from '../types/analytics.ts';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchAnalytics = async (datasetId: string): Promise<AnalyticsData> => {
  const { data } = await apiClient.get<AnalyticsData>(`/analytics/${datasetId}`);
  return data;
};

export default apiClient;
