import { api } from "./api";
import type { StatsOverview } from "../types/api";

// Làm thêm: thống kê cho admin
export async function getOverview(days: number): Promise<StatsOverview> {
  const res = await api.get<StatsOverview>("/stats/overview", { params: { days } });
  return res.data;
}
