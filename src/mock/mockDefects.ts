import { DefectTrend, RootCause } from "../types";

export const defectTrends: DefectTrend[] = [
  { week: "Nov Wk1", category: "Battery", count: 6 },
  { week: "Nov Wk1", category: "Brakes", count: 2 },
  { week: "Nov Wk2", category: "Battery", count: 5 },
  { week: "Nov Wk2", category: "Suspension", count: 3 },
  { week: "Nov Wk3", category: "Battery", count: 4 },
  { week: "Nov Wk3", category: "Electronics", count: 2 },
  { week: "Nov W4", category: "Brakes", count: 3 },
  { week: "Nov W4", category: "Tires", count: 2 }
];

export const rootCauses: RootCause[] = [
  {
    category: "Battery BMS firmware bug",
    variable: "Firmware v3.1",
    confidence: 88,
    impact: "120 vehicles, ₹5.7L",
    capaStatus: "Open",
    description: "Random BMS resets causing undercharging.",
    actions: [
      "Release firmware patch for v3.1",
      "Recall affected vehicles in region"
    ],
    expectedReduction: "82% drop in battery failures"
  },
  {
    category: "Brake pad material variance",
    variable: "Supplier X-2045",
    confidence: 76,
    impact: "45 vehicles, ₹2.1L",
    capaStatus: "In progress",
    description: "Inconsistent friction material causing premature wear.",
    actions: [
      "Audit supplier QC process",
      "Implement batch testing for new shipments"
    ],
    expectedReduction: "90% reduction in premature wear"
  },
  {
    category: "Suspension bushing failure",
    variable: "Part #SB-789",
    confidence: 92,
    impact: "67 vehicles, ₹3.8L",
    capaStatus: "Implemented",
    description: "Rubber compound degrades in high humidity.",
    actions: [
      "Switch to weather-resistant compound",
      "Update maintenance schedule for humid regions"
    ],
    expectedReduction: "95% reduction in related failures"
  }
];
