import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getDashboardStats, getDashboardTrends } from '../services/dashboardService';
import { DashboardStatsResponse, DashboardTrendsResponse } from '../types/types';

export const useDashboardStats = () => {
  return useQuery<DashboardStatsResponse>({
    queryKey : ['dashboard', 'stats'],
    queryFn : getDashboardStats,
    staleTime: 1000 * 60,
    refetchInterval: 1000 * 60
  })
}

export const useDashboardTrends = (days : number) => {
  return useQuery<DashboardTrendsResponse>({
    queryKey : ['dashboard', 'trends', days],
    queryFn : () => getDashboardTrends(days),
    staleTime: 1000 * 60,
    placeholderData: keepPreviousData,
  })
}
