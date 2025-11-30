export type UserRole =
  | "Service Center Manager"
  | "Customer Support"
  | "Manufacturing Quality Engineer"
  | "Security Analyst";

export interface AgentStatus {
  name: string;
  type: string;
  online: boolean;
  status: "Online" | "Degraded" | "Offline";
  avgResponseMs: number;
  msgPerHour: number;
}

export interface Vehicle {
  id: string;
  vin: string;
  customer: string;
  oem: string;
  model: string;
  lastUpdate: string;
  anomalyScore: number;
  predictedFailure: string;
  etaFailure: string;
  priority: "Low" | "Medium" | "High";
  status: "Normal" | "Watch" | "Service Needed";
}

export interface Appointment {
  id: string;
  customer: string;
  vehicleId: string;
  preferredSlot: string;
  agentSlot: string;
  probability: number;
  channel: "Voice" | "SMS" | "App";
  status: "Booked" | "Pending" | "Rescheduled" | "Missed";
}

export interface Call {
  date: string;
  customer: string;
  language: string;
  intent: string;
  outcome: string;
  agent: string;
  transcript: TranscriptTurn[];
  durationMin: number;
  sentiment: "Positive" | "Neutral" | "Negative";
  persuasion: string[];
}

export interface TranscriptTurn {
  speaker: "Agent" | "Customer";
  text: string;
  highlight?: boolean;
}

export interface DefectTrend {
  week: string;
  category: string;
  count: number;
}

export interface RootCause {
  category: string;
  variable: string;
  confidence: number;
  impact: string;
  capaStatus: "Open" | "In progress" | "Implemented";
  description: string;
  actions: string[];
  expectedReduction: string;
}

export interface AnomalyEvent {
  timestamp: string;
  actor: string;
  riskScore: number;
  type: string;
  status: "Investigating" | "Dismissed" | "Escalated";
}

export interface Settings {
  languages: string[];
  timeZone: string;
  alertThreshold: number;
}
