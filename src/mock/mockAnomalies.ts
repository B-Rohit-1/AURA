import { AnomalyEvent } from "../types";

export const anomalyEvents: AnomalyEvent[] = [
  {
    timestamp: "2025-11-30 03:51",
    actor: "Customer Support Agent",
    riskScore: 56,
    type: "Unusual IP",
    status: "Investigating"
  },
  {
    timestamp: "2025-11-30 09:11",
    actor: "Master Agent",
    riskScore: 75,
    type: "Abnormal message rate",
    status: "Escalated"
  },
  {
    timestamp: "2025-11-29 14:22",
    actor: "System",
    riskScore: 92,
    type: "Unauthorized access attempt",
    status: "Dismissed"
  },
  {
    timestamp: "2025-11-29 08:15",
    actor: "Data Analysis Agent",
    riskScore: 34,
    type: "Unusual data export",
    status: "Dismissed"
  },
  {
    timestamp: "2025-11-28 16:45",
    actor: "External API",
    riskScore: 68,
    type: "Rate limit exceeded",
    status: "Investigating"
  }
];
