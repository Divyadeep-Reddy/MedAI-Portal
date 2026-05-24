import { motion } from "motion/react";
import { 
  ShieldCheck, 
  ArrowRight, 
  TrendingUp, 
  Activity, 
  Microscope, 
  Stethoscope, 
  Compass, 
  MessageSquare, 
  Users, 
  Lock 
} from "lucide-react";

interface DashboardViewProps {
  onNavigate: (tab: "dashboard" | "symptoms" | "chat" | "appointments") => void;
  predictedSpecialty?: string;
  hasRecentAnalysis?: boolean;
}

export default function DashboardView({ onNavigate, predictedSpecialty, hasRecentAnalysis }: DashboardViewProps) {
  return (
    <div id="dashboard-view" className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto pt-4 md:pt-12 px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e6fcf4] text-[#00714d] border border-[#a3f4d5] font-semibold text-xs tracking-wide"
            >
              <ShieldCheck className="w-4 h-4" />
              HIPAA Compliant &amp; Doctor-Vetted AI
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0b1c30] tracking-tight leading-tight"
            >
              Your Health, <br />
              <span className="text-[#006591] italic underline decoration-sky-300">Decoded by AI.</span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-[#3e4850] text-base md:text-lg max-w-xl leading-relaxed"
            >
              Experience the next generation of clinical intelligence. MedAI combines advanced diagnostic models with human expertise to provide instant, reliable health insights tailored to you.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button 
                id="btn-hero-symptom-check"
                onClick={() => onNavigate("symptoms")}
                className="bg-[#006591] text-white px-6 md:px-8 py-4 rounded-xl font-semibold shadow-lg shadow-sky-800/20 hover:bg-[#005275] hover:scale-[1.02] transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                Start AI Symptom Check
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                id="btn-hero-find-specialist"
                onClick={() => onNavigate("appointments")}
                className="bg-white text-[#006591] border-2 border-[#006591]/20 px-6 md:px-8 py-4 rounded-xl font-semibold hover:bg-[#eff4ff] hover:border-[#006591]/40 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                Find a Specialist
              </button>
            </motion.div>

            {hasRecentAnalysis && predictedSpecialty && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-sky-50 border border-sky-100 rounded-xl max-w-lg mt-6 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="p-2 bg-sky-100 text-sky-800 rounded-lg">
                    <Activity className="w-5 h-5 animate-pulse" />
                  </span>
                  <div>
                    <h4 className="font-semibold text-sm text-sky-950">Active Symptom Report</h4>
                    <p className="text-xs text-sky-800">Recommendation: Match with a <b>{predictedSpecialty}</b></p>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate("appointments")}
                  className="text-xs font-semibold text-sky-700 hover:text-sky-900 flex items-center gap-1 cursor-pointer"
                >
                  Schedule Now <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            )}
          </div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-5 relative h-[380px] md:h-[520px] mt-8 lg:mt-0 flex items-center justify-center">
            <div className="absolute inset-0 bg-[#0ea5e9]/10 rounded-full blur-[100px] -z-10 animate-pulse"></div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-full h-full"
            >
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu0tRpKyue7obqYlnWQ3eA63FMFPYfwN_jVbB9XFBVMvNzXdzrq4K8RoQ3y9AV4qS46je_uud67jZV7WXItOAdEhLgIlhH5YBrlemb0PFbf0Hy2R9AEi-KGRwSMg7nQlEYYuUZG0l7KTlcEr3UoVNmhaUBn1v759XKb0uLUG6ENbdqNviIrWaC0-Vx6gzcSSIK2OaMxKhPzZPTSIgwbzNYBL1AgjSwv4qA8FAy0xQvCQuX-hxUA8-Cuf5rIwqI_p5Jbwuvrg5G7oE"
                alt="AI Health Decoding Holographic Visualization" 
                className="w-full h-full object-cover rounded-3xl shadow-2xl border border-white/50 bg-[#0b1c30]/10"
              />

              {/* Float Data Card */}
              <motion.div 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -bottom-4 -left-4 md:-left-6 bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-white/40 max-w-[240px]"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <TrendingUp className="w-5 h-5 text-[#006c49]" />
                  <span className="font-semibold text-xs text-[#3e4850] uppercase tracking-wider">Real-time Analysis</span>
                </div>
                <div className="h-2 w-full bg-[#e5eeff] rounded-full overflow-hidden">
                  <div className="h-full bg-[#006c49] w-3/4 rounded-full"></div>
                </div>
                <p className="font-bold text-xs text-[#006c49] mt-2">99.8% Accuracy Score</p>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Trust Markers Section */}
      <section className="py-12 bg-[#eff4ff] border-y border-[#bec8d2]/30">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs font-semibold text-[#6e7881] uppercase tracking-widest mb-8">Trusted by Leading Institutions</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-75">
            <div className="flex items-center gap-2 text-base md:text-lg font-bold text-[#0b1c30]">
              <Stethoscope className="w-6 h-6 text-[#006591]" />
              MetroHealth
            </div>
            <div className="flex items-center gap-2 text-base md:text-lg font-bold text-[#0b1c30]">
              <Microscope className="w-6 h-6 text-[#006591]" />
              BioLabs
            </div>
            <div className="flex items-center gap-2 text-base md:text-lg font-bold text-[#0b1c30]">
              <Activity className="w-6 h-6 text-[#006591]" />
              VitalCare
            </div>
            <div className="flex items-center gap-2 text-base md:text-lg font-bold text-[#0b1c30]">
              <Compass className="w-6 h-6 text-[#006591]" />
              SwiftMed
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3.5xl font-bold text-[#0b1c30] mb-3">Intelligence at Every Step</h2>
          <p className="text-[#3e4850] text-sm md:text-base max-w-2xl mx-auto">
            Our multi-layered AI approach ensures that you receive the fastest, most accurate information while keeping your data encrypted and private.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1: Symptom Analysis - Large */}
          <div 
            onClick={() => onNavigate("symptoms")}
            className="md:col-span-2 bg-white p-8 md:p-10 rounded-3xl border border-[#bec8d2]/40 hover:shadow-xl hover:border-[#006591]/30 transition-all duration-300 group relative overflow-hidden cursor-pointer"
          >
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#0ea5e9]/5 rounded-bl-full transition-transform duration-500 group-hover:scale-125"></div>
            <div className="relative z-10 space-y-5">
              <span className="inline-flex w-12 h-12 bg-[#0ea5e9]/10 text-[#006591] rounded-2xl items-center justify-center font-bold">
                <Activity className="w-6 h-6" />
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-[#0b1c30]">Symptom Analysis</h3>
              <p className="text-[#3e4850] text-sm leading-relaxed max-w-md">
                Our neural network parses thousands of medical journals to cross-reference your symptoms with clinically documented cases in seconds.
              </p>
              <ul className="mt-6 space-y-2.5 pt-2">
                <li className="flex items-center gap-2.5 text-[#0b1c30] text-xs font-semibold">
                  <span className="w-5 h-5 rounded-full bg-[#e6fcf4] text-[#006c49] flex items-center justify-center text-[10px] font-bold">✓</span>
                  5,000+ Conditions Tracked
                </li>
                <li className="flex items-center gap-2.5 text-[#0b1c30] text-xs font-semibold">
                  <span className="w-5 h-5 rounded-full bg-[#e6fcf4] text-[#006c49] flex items-center justify-center text-[10px] font-bold">✓</span>
                  Instant Preliminary Reports
                </li>
              </ul>
            </div>
          </div>

          {/* Feature 2: 24/7 AI Chat Support - Violet Theme */}
          <div 
            onClick={() => onNavigate("chat")}
            className="bg-[#e1e0ff] text-[#1407ad] p-8 md:p-10 rounded-3xl hover:shadow-xl transition-all duration-300 relative overflow-hidden cursor-pointer group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#8d90ff]/10 rounded-bl-full transition-transform duration-300 group-hover:scale-110"></div>
            <div className="space-y-5">
              <span className="inline-flex w-12 h-12 bg-white/40 text-[#1407ad] rounded-2xl items-center justify-center font-bold">
                <MessageSquare className="w-6 h-6" />
              </span>
              <h3 className="text-lg md:text-xl font-bold">24/7 AI Chat Support</h3>
              <p className="text-[#1407ad]/80 text-sm leading-relaxed">
                Always-on companion for medication reminders, recovery tracking, and basic health queries.
              </p>
            </div>
          </div>

          {/* Feature 3: Smart Matching - Green Container */}
          <div 
            onClick={() => onNavigate("appointments")}
            className="bg-[#6cf8bb]/30 text-[#00714d] p-8 md:p-10 rounded-3xl hover:shadow-xl transition-all duration-300 relative overflow-hidden cursor-pointer group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#6cf8bb]/10 rounded-bl-full transition-transform duration-300 group-hover:scale-110"></div>
            <div className="space-y-5">
              <span className="inline-flex w-12 h-12 bg-white/40 text-[#00714d] rounded-2xl items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </span>
              <h3 className="text-lg md:text-xl font-bold">Smart Matching</h3>
              <p className="text-[#00714d]/80 text-sm leading-relaxed">
                Connect with the top 1% of specialists in your area based on your specific health profile and insurance.
              </p>
            </div>
          </div>

          {/* Feature 4: End-to-End Encryption - Dark Slate */}
          <div className="md:col-span-2 bg-[#213145] text-[#eaf1ff] p-8 md:p-10 rounded-3xl hover:shadow-xl transition-all duration-300 relative overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-8 space-y-4">
                <span className="inline-block px-3 py-1 bg-[#006591] text-white text-[10px] font-bold rounded-lg uppercase tracking-wider">
                  NEW FEATURE
                </span>
                <h3 className="text-xl font-bold">End-to-End Encryption</h3>
                <p className="text-[#bec8d2] text-sm leading-relaxed">
                  Your data never leaves our secure enclave. We use military-grade AES-256 encryption to ensure complete privacy.
                </p>
              </div>
              <div className="sm:col-span-4 flex justify-center sm:justify-end opacity-20 group-hover:opacity-30 transition-opacity">
                <Lock className="w-32 h-32 text-sky-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 text-center pt-8">
        <div className="bg-[#d3e4fe] rounded-[40px] py-14 px-6 md:px-12 relative overflow-hidden shadow-sm">
          {/* Abstract background decor */}
          <div className="absolute -top-20 -left-20 w-56 h-56 bg-[#006591]/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -right-20 w-56 h-56 bg-[#494bd6]/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4px font-bold text-[#0b1c30] tracking-tight">Ready to decode your health?</h2>
            <p className="text-[#3e4850] text-sm md:text-base leading-relaxed">
              Join over 500,000 patients who trust MedAI for their daily health insights and streamlined specialist services.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <button 
                onClick={() => onNavigate("symptoms")}
                className="bg-[#006591] text-white px-8 py-4 rounded-xl font-semibold shadow-md hover:bg-[#005275] hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                Get Started Free
              </button>
              <button 
                onClick={() => onNavigate("chat")}
                className="bg-white text-[#0b1c30] px-8 py-4 rounded-xl font-semibold border border-[#bec8d2] hover:bg-slate-50 transition-all cursor-pointer"
              >
                Talk to Sales (24/7 Support)
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
