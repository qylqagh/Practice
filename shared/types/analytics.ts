export interface AnalyticsDTO {
  byStatus: { status: string; name: string; count: number }[]
  byPriority: { priority: string; count: number }[]
  sla: { met: number; breached: number; openOverdue: number }
  workload: { assigneeId: string | null; name: string; count: number }[]
}
