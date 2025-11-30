import { Vehicle } from "../types";

export const vehicles: Vehicle[] = [
  {
    id: "VH1001",
    vin: "WAUZZZ8K3BA123456",
    customer: "Harsha Suri",
    oem: "Tesla",
    model: "Model S",
    lastUpdate: "2025-11-30 18:32",
    anomalyScore: 91,
    predictedFailure: "Battery (BMS temperature)",
    etaFailure: "12 days",
    priority: "High",
    status: "Service Needed"
  },
  {
    id: "VH1002",
    vin: "3VWSE69M44M033444",
    customer: "Priya Mehrotra",
    oem: "Hyundai",
    model: "Ioniq",
    lastUpdate: "2025-11-30 17:10",
    anomalyScore: 36,
    predictedFailure: "Brake pads wear",
    etaFailure: "45 days",
    priority: "Medium",
    status: "Watch"
  },
  {
    id: "VH1003",
    vin: "1HGCM82633A004352",
    customer: "Raghav Goyal",
    oem: "Mahindra",
    model: "eVerito",
    lastUpdate: "2025-11-29 20:24",
    anomalyScore: 12,
    predictedFailure: "None",
    etaFailure: "-",
    priority: "Low",
    status: "Normal"
  },
  {
    id: "VH1004",
    vin: "MA3YF1EF5NY123456",
    customer: "Ananya Patel",
    oem: "Tata",
    model: "Nexon EV",
    lastUpdate: "2025-11-30 15:45",
    anomalyScore: 68,
    predictedFailure: "Tire pressure imbalance",
    etaFailure: "7 days",
    priority: "High",
    status: "Service Needed"
  },
  {
    id: "VH1005",
    vin: "MBJNC31T2MJ123456",
    customer: "Rahul Sharma",
    oem: "Mercedes",
    model: "EQC",
    lastUpdate: "2025-11-30 09:15",
    anomalyScore: 24,
    predictedFailure: "None",
    etaFailure: "-",
    priority: "Low",
    status: "Normal"
  }
];
