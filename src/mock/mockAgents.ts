import { AgentStatus } from "../types";

export const agents: AgentStatus[] = [
  { name: "Master Agent", type: "Orchestrator", online: true, status: "Online", avgResponseMs: 90, msgPerHour: 720 },
  { name: "Data Analysis Agent", type: "Worker", online: true, status: "Online", avgResponseMs: 105, msgPerHour: 460 },
  { name: "Diagnosis Agent", type: "Worker", online: true, status: "Online", avgResponseMs: 110, msgPerHour: 310 },
  { name: "Customer Engagement Agent", type: "Worker", online: true, status: "Online", avgResponseMs: 80, msgPerHour: 680 },
  { name: "Scheduling Agent", type: "Worker", online: true, status: "Online", avgResponseMs: 95, msgPerHour: 400 },
  { name: "Feedback Agent", type: "Worker", online: true, status: "Degraded", avgResponseMs: 190, msgPerHour: 128 },
  { name: "Manufacturing Quality Insights Agent", type: "Worker", online: false, status: "Offline", avgResponseMs: 0, msgPerHour: 0 }
];
