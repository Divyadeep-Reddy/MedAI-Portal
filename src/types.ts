export interface Condition {
  name: string;
  confidence: number;
  severity: "Low" | "Medium" | "High" | "Critical";
  urgency: string;
  description: string;
  specialistNeeded: string;
  selfCare: string[];
  recommendedActions: string[];
}

export interface SymptomReport {
  symptomsExtracted: string[];
  conditions: Condition[];
  generalAdvice: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface Specialist {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  availability: string[];
  hospital: string;
  insuranceAccepted: string[];
  location: string;
  onlineConsult: boolean;
  avatar: string;
}

export interface Appointment {
  id: string;
  specialist: Specialist;
  date: string;
  time: string;
  reason: string;
  status: "Scheduled" | "Confirmed" | "Completed" | "Cancelled";
  clinicalNote?: string;
}
