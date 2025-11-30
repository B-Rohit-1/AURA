import { Appointment } from "../types";

export const appointments: Appointment[] = [
  {
    id: "APPT2022",
    customer: "Harsha Suri",
    vehicleId: "VH1001",
    preferredSlot: "2025-12-01 14:00",
    agentSlot: "2025-12-01 15:30",
    probability: 92,
    channel: "Voice",
    status: "Booked"
  },
  {
    id: "APPT1348",
    customer: "Priya Mehrotra",
    vehicleId: "VH1002",
    preferredSlot: "2025-12-02 09:00",
    agentSlot: "2025-12-02 09:00",
    probability: 81,
    channel: "App",
    status: "Pending"
  },
  {
    id: "APPT1987",
    customer: "Ananya Patel",
    vehicleId: "VH1004",
    preferredSlot: "2025-12-03 11:00",
    agentSlot: "2025-12-03 11:30",
    probability: 87,
    channel: "SMS",
    status: "Booked"
  },
  {
    id: "APPT2045",
    customer: "Rahul Sharma",
    vehicleId: "VH1005",
    preferredSlot: "2025-12-04 16:00",
    agentSlot: "2025-12-04 16:00",
    probability: 65,
    channel: "App",
    status: "Pending"
  },
  {
    id: "APPT2101",
    customer: "Raghav Goyal",
    vehicleId: "VH1003",
    preferredSlot: "2025-12-05 10:00",
    agentSlot: "2025-12-05 10:30",
    probability: 78,
    channel: "Voice",
    status: "Booked"
  }
];
