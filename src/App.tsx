import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  Activity, 
  MessageSquare, 
  Users, 
  LayoutDashboard, 
  Bell, 
  ShieldAlert, 
  ChevronRight,
  Info
} from "lucide-react";

import { SymptomReport, Appointment } from "./types";
import DashboardView from "./components/DashboardView";
import SymptomChecker from "./components/SymptomChecker";
import ChatAssistant from "./components/ChatAssistant";
import SpecialistFinder from "./components/SpecialistFinder";

export default function App() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "symptoms" | "chat" | "appointments">("dashboard");
  const [lastReport, setLastReport] = useState<SymptomReport | null>(null);
  const [specialtyFilter, setSpecialtyFilter] = useState<string>("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  // Initial booked appointments array state
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: "appt-seeded-1",
      specialist: {
        id: "doc-3",
        name: "Dr. Sarah Jenkins",
        specialty: "Primary Care Doctor",
        rating: 4.95,
        reviewsCount: 310,
        experienceYears: 14,
        hospital: "VitalCare Family Practice",
        location: "VitalCare Main St Clinic",
        onlineConsult: true,
        insuranceAccepted: ["BlueCross", "Aetna", "UnitedHealth", "Cigna", "Medicare"],
        availability: [],
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCS2KZdTO55fUioo8pQlfpF3JShWdrkizdIX569QIevci4Tlvw7MTtwErZBlTdDMkyrQo3w8bSWVzM9E1Aab2efI57ZZGLMyiHnRglqI48i57Yq6-13OLSYTygq4Dy03GRqx13jVrbrnRfy7kJ8FGS7JlEjXV7XqYbGvHdN2cI_RQl6Q9mNZHxed3iEIzLcvVc3J62Ug4omISZiPW6rEi_p4dCxzgDNZzJiUm14UnJoAr-yTreXuxJeljHhB4L3FpFmTNLrKQLbMHA"
      },
      date: "Wednesday",
      time: "08:30 AM",
      reason: "Annual physical routing check-up",
      status: "Confirmed"
    }
  ]);

  const handleBookAppointment = (appt: Appointment) => {
    setAppointments((prev) => [appt, ...prev]);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleReportCreated = (report: SymptomReport) => {
    setLastReport(report);
    // Extracted suggested specialty could trigger preloading filter under Doctors!
    if (report.conditions && report.conditions.length > 0) {
      setSpecialtyFilter(report.conditions[0].specialistNeeded);
    }
  };

  const derivedPredictedSpecialty = lastReport?.conditions?.[0]?.specialistNeeded;

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col justify-between font-sans antialiased pb-28">
      
      {/* Disclaimer Top Notification bar */}
      {showDisclaimer && (
        <div className="bg-[#003751] text-sky-100 py-2.5 px-4 text-xs font-medium text-center relative flex items-center justify-center gap-2">
          <Info className="w-4 h-4 text-sky-300 flex-shrink-0" />
          <span><b>Note:</b> MedAI Clinical portal utilizes Gemini Large Models to parse symptom parameters and is for advisory pre-clinical support.</span>
          <button 
            onClick={() => setShowDisclaimer(false)}
            className="absolute right-3 top-2.5 hover:text-white text-sky-300 font-bold focus:outline-none cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Top Application Bar Nav */}
      <header className="bg-white border-b border-[#bec8d2]/30 sticky top-0 z-40 shadow-sm/5">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          
          <div className="flex items-center gap-3">
            {/* Header medical profile image */}
            <div className="w-10 h-10 rounded-full border border-sky-100 overflow-hidden flex items-center justify-center bg-sky-50 flex-shrink-0">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCS2KZdTO55fUioo8pQlfpF3JShWdrkizdIX569QIevci4Tlvw7MTtwErZBlTdDMkyrQo3w8bSWVzM9E1Aab2efI57ZZGLMyiHnRglqI48i57Yq6-13OLSYTygq4Dy03GRqx13jVrbrnRfy7kJ8FGS7JlEjXV7XqYbGvHdN2cI_RQl6Q9mNZHxed3iEIzLcvVc3J62Ug4omISZiPW6rEi_p4dCxzgDNZzJiUm14UnJoAr-yTreXuxJeljHhB4L3FpFmTNLrKQLbMHA" 
                alt="Doctor Profile Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
            <h1 
              onClick={() => setActiveTab("dashboard")}
              className="font-bold text-lg md:text-xl text-[#006591] tracking-tight flex items-center gap-1 cursor-pointer select-none"
            >
              MedAI Portal
            </h1>
          </div>

          {/* Desktop Navigation Link Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/60 p-1 rounded-xl">
            <button
              id="top-nav-dashboard"
              onClick={() => setActiveTab("dashboard")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === "dashboard" 
                  ? "bg-white text-[#006591] shadow-sm" 
                  : "text-[#3e4850] hover:text-[#0b1c30]"
              }`}
            >
              Dashboard
            </button>
            <button
              id="top-nav-symptoms"
              onClick={() => setActiveTab("symptoms")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === "symptoms" 
                  ? "bg-white text-[#006591] shadow-sm" 
                  : "text-[#3e4850] hover:text-[#0b1c30]"
              }`}
            >
              Symptoms
            </button>
            <button
              id="top-nav-chat"
              onClick={() => setActiveTab("chat")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === "chat" 
                  ? "bg-white text-[#006591] shadow-sm" 
                  : "text-[#3e4850] hover:text-[#0b1c30]"
              }`}
            >
              Chat
            </button>
            <button
              id="top-nav-appointments"
              onClick={() => setActiveTab("appointments")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === "appointments" 
                  ? "bg-white text-[#006591] shadow-sm" 
                  : "text-[#3e4850] hover:text-[#0b1c30]"
              }`}
            >
              Appointments
            </button>
          </nav>

          {/* Alert Alerts / Notifications bell */}
          <div className="flex items-center gap-2 relative">
            <button
              id="btn-bell-notifications"
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="p-2 bg-slate-50 hover:bg-slate-100 text-[#006591] rounded-full transition-colors relative cursor-pointer outline-none"
            >
              <Bell className="w-5 h-5" />
              {(lastReport || appointments.length > 0) && (
                <span className="w-2 h-2 bg-sky-500 rounded-full absolute top-1 right-1 border border-white animate-pulse"></span>
              )}
            </button>

            {/* Notification drop-down popover */}
            <AnimatePresence>
              {notificationsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-11 bg-white border border-slate-100 rounded-2xl p-4 shadow-xl w-72 z-50 space-y-3"
                >
                  <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                    <span className="font-bold text-xs text-slate-800">Notifications</span>
                    <button onClick={() => setNotificationsOpen(false)} className="text-[10px] text-slate-400 font-bold hover:text-slate-600 cursor-pointer">dismiss</button>
                  </div>
                  <div className="space-y-2 max-h-56 overflow-y-auto">
                    {lastReport ? (
                      <div className="p-2.5 bg-sky-50 rounded-xl border border-sky-100/30 text-xs">
                        <p className="font-semibold text-slate-800">Symptom check ready</p>
                        <p className="text-slate-500 text-[10px] mt-0.5">Predicted specialty: <b>{derivedPredictedSpecialty}</b></p>
                      </div>
                    ) : null}
                    {appointments.map((appt) => (
                      <div key={appt.id} className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-100/50 text-xs">
                        <p className="font-semibold text-emerald-950">Appointment Confirmed</p>
                        <p className="text-emerald-800 text-[10px] mt-0.5">With {appt.specialist.name} on {appt.date}</p>
                      </div>
                    ))}
                    {!lastReport && appointments.length === 0 && (
                      <p className="text-slate-400 text-xs text-center py-4">No active notices.</p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </header>

      {/* Main Container Workspace with dynamic animation */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-8 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === "dashboard" && (
              <DashboardView 
                onNavigate={setActiveTab} 
                predictedSpecialty={derivedPredictedSpecialty}
                hasRecentAnalysis={!!lastReport}
              />
            )}
            {activeTab === "symptoms" && (
              <SymptomChecker 
                onNavigate={setActiveTab} 
                onSetReport={handleReportCreated} 
                lastReport={lastReport}
                onSelectSpecialtyFilter={setSpecialtyFilter}
              />
            )}
            {activeTab === "chat" && (
              <ChatAssistant />
            )}
            {activeTab === "appointments" && (
              <SpecialistFinder 
                specialtyFilter={specialtyFilter} 
                onClearSpecialtyFilter={() => setSpecialtyFilter("")}
                appointments={appointments}
                onBookAppointment={handleBookAppointment}
                onCancelAppointment={handleCancelAppointment}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Sticky Tab Navigation Bar (Fits the exact mockup styles from screenshots!) */}
      <nav className="fixed bottom-0 left-0 w-full z-40 flex justify-around items-center h-20 bg-white border-t border-[#bec8d2]/40 pb-safe shadow-lg rounded-t-2xl">
        <button 
          id="bottom-tab-dashboard"
          onClick={() => setActiveTab("dashboard")}
          className={`flex flex-col items-center justify-center px-4 py-1.5 transition-all text-xs outline-none cursor-pointer ${
            activeTab === "dashboard"
              ? "bg-[#6cf8bb]/35 text-[#00714d] rounded-full font-bold scale-102"
              : "text-[#3e4850] hover:text-[#006591]"
          }`}
        >
          <LayoutDashboard className="w-5 h-5 mb-0.5" />
          <span>Dashboard</span>
        </button>

        <button 
          id="bottom-tab-symptoms"
          onClick={() => setActiveTab("symptoms")}
          className={`flex flex-col items-center justify-center px-4 py-1.5 transition-all text-xs outline-none cursor-pointer ${
            activeTab === "symptoms"
              ? "bg-[#6cf8bb]/35 text-[#00714d] rounded-full font-bold scale-102"
              : "text-[#3e4850] hover:text-[#006591]"
          }`}
        >
          <Activity className="w-5 h-5 mb-0.5" />
          <span>Symptoms</span>
        </button>

        <button 
          id="bottom-tab-chat"
          onClick={() => setActiveTab("chat")}
          className={`flex flex-col items-center justify-center px-4 py-1.5 transition-all text-xs outline-none cursor-pointer ${
            activeTab === "chat"
              ? "bg-[#6cf8bb]/35 text-[#00714d] rounded-full font-bold scale-102"
              : "text-[#3e4850] hover:text-[#006591]"
          }`}
        >
          <MessageSquare className="w-5 h-5 mb-0.5" />
          <span>Chat</span>
        </button>

        <button 
          id="bottom-tab-appointments"
          onClick={() => setActiveTab("appointments")}
          className={`flex flex-col items-center justify-center px-4 py-1.5 transition-all text-xs outline-none cursor-pointer ${
            activeTab === "appointments"
              ? "bg-[#6cf8bb]/35 text-[#00714d] rounded-full font-bold scale-102"
              : "text-[#3e4850] hover:text-[#006591]"
          }`}
        >
          <Users className="w-5 h-5 mb-0.5" />
          <span>Appointments</span>
        </button>
      </nav>

    </div>
  );
}
