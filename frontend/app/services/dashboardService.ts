import api from '@/lib/axios';
import { DashboardStatsResponse, DashboardTrendsResponse } from "../types/types"

export const getDashboardStats = async () : Promise<DashboardStatsResponse> => {
  const response = await api.get<DashboardStatsResponse>('/api/dashboard/stats')
  return response.data
}

export const getDashboardTrends = async (
  days: number
) : Promise<DashboardTrendsResponse> => {
  const response = await api.get<DashboardTrendsResponse>(
    `/api/dashboard/trends?days=${days}`
  )
  return response.data
}