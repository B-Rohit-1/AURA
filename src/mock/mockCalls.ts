import { Call } from "../types";

export const calls: Call[] = [
  {
    date: "2025-11-30 09:14",
    customer: "Shweta Tiwari",
    language: "English",
    intent: "Appointment Booking",
    outcome: "Booked",
    agent: "Customer Engagement Agent",
    durationMin: 4,
    sentiment: "Positive",
    persuasion: ["Cost-benefit"],
    transcript: [
      { speaker: "Agent", text: "Hello! This is Aura Agent, here to help you schedule preventive maintenance." },
      { speaker: "Customer", text: "It's a busy week, could you call back?", highlight: true },
      { speaker: "Agent", text: "Of course. Just so you know, scheduled maintenance now can avoid an emergency repair costing ₹18K later.", highlight: true },
      { speaker: "Customer", text: "That's useful. Let's book for Thursday.", highlight: false }
    ]
  },
  {
    date: "2025-11-29 14:22",
    customer: "Rahul Verma",
    language: "Hindi",
    intent: "Vehicle Concern",
    outcome: "Escalated to Technician",
    agent: "Diagnosis Agent",
    durationMin: 7,
    sentiment: "Neutral",
    persuasion: ["Expertise"],
    transcript: [
      { speaker: "Agent", text: "Namaste! I understand you're hearing a strange noise from your vehicle?" },
      { speaker: "Customer", text: "Yes, it's a grinding sound when I brake." },
      { speaker: "Agent", text: "I'll connect you with our technician for a quick diagnosis." }
    ]
  },
  {
    date: "2025-11-28 11:05",
    customer: "Priyanka Singh",
    language: "English",
    intent: "Service Follow-up",
    outcome: "Satisfaction Survey Sent",
    agent: "Feedback Agent",
    durationMin: 3,
    sentiment: "Positive",
    persuasion: ["Reciprocity"],
    transcript: [
      { speaker: "Agent", text: "Hello Ms. Singh, this is Aura following up on your recent service. How's your vehicle running?" },
      { speaker: "Customer", text: "Much better now, thank you!" },
      { speaker: "Agent", text: "Great! We've sent a quick survey to help us improve our service." }
    ]
  }
];
