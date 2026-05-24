import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Activity, 
  ShieldCheck, 
  Plus, 
  AlertCircle,
  HelpCircle, 
  ArrowRight,
  RefreshCw,
  Clock,
  CheckCircle2,
  Bookmark,
  ChevronRight,
  Search
} from "lucide-react";
import { SymptomReport, Condition } from "../types";

interface SymptomCheckerProps {
  onNavigate: (tab: "dashboard" | "symptoms" | "chat" | "appointments") => void;
  onSetReport: (report: SymptomReport) => void;
  lastReport: SymptomReport | null;
  onSelectSpecialtyFilter: (specialty: string) => void;
}

export default function SymptomChecker({ 
  onNavigate, 
  onSetReport, 
  lastReport,
  onSelectSpecialtyFilter
}: SymptomCheckerProps) {
  const [step, setStep] = useState<1 | 2>(lastReport ? 2 : 1);
  const [description, setDescription] = useState("");
  const [chips, setChips] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Suggested keywords we look up interactively to populate symptom chips
  const suggestedKeywordsMap: { [key: string]: string } = {
    headache: "Headache",
    head: "Headache",
    migraine: "Headache",
    "back pain": "Lower back pain",
    back: "Lower back pain",
    spine: "Lower back pain",
    lumbar: "Lower back pain",
    dizzy: "Dizziness",
    dizziness: "Dizziness",
    lightheaded: "Dizziness",
    nausea: "Nausea",
    sick: "Nausea",
    vomit: "Nausea",
    cough: "Coughing",
    coughing: "Coughing",
    throat: "Coughing",
    fever: "Fever",
    temperature: "Fever",
    hot: "Fever",
    fatigue: "General fatigue",
    tired: "General fatigue",
    exhausted: "General fatigue"
  };

  // Extract chips in real-time as user types
  useEffect(() => {
    const text = description.toLowerCase();
    const extractedSet = new Set<string>();
    
    Object.keys(suggestedKeywordsMap).forEach(keyword => {
      if (text.includes(keyword)) {
        extractedSet.add(suggestedKeywordsMap[keyword]);
      }
    });

    setChips(Array.from(extractedSet));
  }, [description]);

  const presetPrompts = [
    { label: `"I've had a headache for 3 days"`, text: "I've had a persistent, throbbing headache for about 3 days. It feels like a tight band around my head and is worse in the afternoon." },
    { label: `"Sharp pain in lower back"`, text: "Sudden sharp muscle strain pain in my lower back after I tried lifting heavy boxes yesterday. It feels stiff and hurts to bend or twist." },
    { label: `"Dizzy and nauseous"`, text: "I have been feeling dizzy and slightly nauseous since morning, especially when rising quickly from bed. I haven't been drinking enough water." }
  ];

  const handleInsertPreset = (text: string) => {
    setDescription(text);
  };

  const handleAddManualChip = (text: string) => {
    if (text && !chips.includes(text)) {
      setChips([...chips, text]);
    }
  };

  const handleAnalyze = async () => {
    if (!description.trim()) {
      setError("Please describe your symptoms in detail before starting the analysis.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/symptoms/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description })
      });

      if (!response.ok) {
        throw new Error("Diagnostic report server failed to respond.");
      }

      const report: SymptomReport = await response.json();
      onSetReport(report);
      setStep(2);
    } catch (err: any) {
      console.error(err);
      setError("We encountered an error parsing your report with the clinical model. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBookDoctor = (specialty: string) => {
    onSelectSpecialtyFilter(specialty);
    onNavigate("appointments");
  };

  const handleReset = () => {
    setDescription("");
    setChips([]);
    setError(null);
    setStep(1);
  };

  const getSeverityBadgeClass = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "bg-rose-100 text-rose-800 border-rose-300";
      case "High":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "Medium":
        return "bg-amber-100 text-amber-800 border-amber-200";
      default:
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
    }
  };

  return (
    <div id="symptom-checker-view" className="max-w-4xl mx-auto space-y-10 pb-12">
      
      {/* Stepper Header Block */}
      <section className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
              step === 1 ? "bg-[#006591] text-white" : "bg-[#00714d] text-white"
            }`}>
              {step === 1 ? "1" : "✓"}
            </span>
            <div>
              <h3 className="text-[#0b1c30] font-bold text-base md:text-lg">Symptom Entry</h3>
              <p className="text-[#3e4850] text-xs">Describe what you are currently feeling</p>
            </div>
          </div>
          
          <div className="hidden md:block flex-1 mx-8 h-[2px] bg-slate-100 relative">
            <div className={`absolute top-0 left-0 h-full bg-[#006591] transition-all duration-500`} style={{ width: step === 1 ? "30%" : "100%" }}></div>
          </div>
          
          <div className={`flex items-center gap-3 transition-opacity duration-300 ${step === 2 ? "opacity-100" : "opacity-40"}`}>
            <span className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm ${
              step === 2 ? "bg-[#006591] text-white" : "bg-slate-200 text-slate-500"
            }`}>
              2
            </span>
            <div>
              <h3 className="text-[#0b1c30] font-semibold text-xs md:text-sm">Analysis &amp; Report</h3>
              <p className="text-[#3e4850] text-[10px]">Review AI predictions and advice</p>
            </div>
          </div>
        </div>
        <p className="text-[#3e4850] text-sm md:text-base leading-relaxed pt-2">
          Help our clinical models understand your concerns by detailing your discomforts in patient-first terminology.
        </p>
      </section>

      {/* Main State Panel */}
      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Input card */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#006591] to-[#494bd6] rounded-3xl blur opacity-5 group-focus-within:opacity-15 transition duration-500"></div>
              
              <div className="relative bg-white border border-[#bec8d2]/40 rounded-3xl p-6 md:p-8 shadow-sm space-y-4">
                <label className="block text-xs font-bold text-[#006591] tracking-widest uppercase">INPUT DESCRIPTION</label>
                
                <textarea 
                  id="textarea-symptom-description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe how you're feeling... (e.g., 'I've had a headache for 3 days and some sharp pain in lower back')"
                  rows={6}
                  className="w-full text-[#0b1c30] text-base md:text-lg placeholder-slate-400 border-none focus:ring-0 resize-none outline-none focus:outline-none"
                />

                {/* Extracted Chips Display */}
                <div className="border-t border-slate-100 pt-4">
                  <span className="text-xs font-bold text-slate-400 block mb-2 uppercase tracking-wide">Extracted Symptoms</span>
                  <div className="flex flex-wrap gap-2 min-h-[36px]">
                    {chips.map((chip, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="px-3.5 py-1.5 bg-[#e6fcf4] text-[#00714d] border border-[#a3f4d5] rounded-full flex items-center gap-1.5 text-xs font-semibold"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#006c49]" />
                        {chip}
                      </motion.div>
                    ))}
                    {chips.length === 0 && (
                      <span className="text-xs text-slate-400 italic self-center">Start describing symptoms to see automatic clinical extraction tags...</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-[#6e7881] tracking-wider uppercase">Example Prompts</span>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                {presetPrompts.map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleInsertPreset(preset.text)}
                    className="px-4 py-2.5 text-left rounded-xl border border-[#bec8d2]/40 bg-white hover:bg-slate-50 text-xs md:text-sm text-[#3e4850] transition-colors focus:outline-none flex items-center justify-between group cursor-pointer"
                  >
                    <span>{preset.label}</span>
                    <Plus className="w-3.5 h-3.5 text-[#006591] opacity-0 group-hover:opacity-100 ml-2 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>

            {/* AI Status or Execution Action */}
            {loading ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#eff4ff] rounded-2xl p-6 border border-[#eedad6]/10 flex items-center gap-6"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#006591] to-[#494bd6] flex items-center justify-center text-white relative">
                  <div className="absolute inset-0 rounded-full border border-sky-400 animate-ping opacity-75"></div>
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>
                <div className="flex-1 space-y-2">
                  <h3 className="font-bold text-base text-[#006591]">Analyzing symptoms...</h3>
                  <div className="h-1.5 w-full bg-[#d3e4fe] rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: "0%" }}
                      animate={{ width: "90%" }}
                      transition={{ duration: 4, ease: "easeInOut" }}
                      className="h-full bg-gradient-to-r from-[#006591] to-[#494bd6] rounded-full"
                    />
                  </div>
                  <p className="text-xs text-[#3e4850] animate-pulse">Consulting global medical journals &amp; neural diagnostic paths...</p>
                </div>
              </motion.div>
            ) : (
              <div className="pt-2">
                <button
                  id="btn-predict-conditions"
                  onClick={handleAnalyze}
                  className="w-full py-4.5 bg-[#006591] hover:bg-[#005275] hover:shadow-lg shadow-sky-800/10 text-white rounded-xl font-semibold text-lg hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-5 h-5 text-sky-200" />
                  Analyze &amp; Predict Conditions
                </button>
              </div>
            )}

            {error && (
              <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 text-sm rounded-xl flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-rose-600" />
                {error}
              </div>
            )}

          </motion.div>
        ) : (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8"
          >
            {/* Symptom Report loaded */}
            {lastReport && (
              <div className="space-y-8">
                
                <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-2 text-xs text-[#3e4850]">
                    <Clock className="w-4 h-4 text-[#006591]" />
                    <span>Report compiled just now</span>
                  </div>
                  <button
                    onClick={handleReset}
                    className="p-2 text-xs font-semibold text-[#006591] hover:bg-slate-50 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Enter New Symptoms
                  </button>
                </div>

                {/* Primary Symptom Extracted Tags Overview */}
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-4">
                  <h3 className="font-bold text-lg text-[#0b1c30]">Extracted Key Indicators</h3>
                  <div className="flex flex-wrap gap-2">
                    {lastReport.symptomsExtracted.map((s, i) => (
                      <span key={i} className="px-3.5 py-1.5 bg-slate-100 text-[#0b1c30] rounded-full text-xs font-semibold border border-slate-200">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Predicted Conditions Loops */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2 px-1">
                    <Activity className="w-5 h-5 text-[#006591]" />
                    <h3 className="font-bold text-lg text-[#0b1c30]">Likely Medical Matches ({lastReport.conditions.length})</h3>
                  </div>

                  {lastReport.conditions.map((cond: Condition, index: number) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.15 }}
                      className="bg-white border border-[#bec8d2]/40 rounded-3xl p-6 md:p-8 hover:shadow-md transition-shadow duration-300 space-y-6"
                    >
                      {/* Top stats line */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                        <div className="space-y-1">
                          <h4 className="text-xl font-bold text-[#0b1c30]">{cond.name}</h4>
                          <span className={`inline-block px-2.5 py-1 text-xs font-bold rounded-lg border ${getSeverityBadgeClass(cond.severity)}`}>
                            {cond.severity} Severity Triage
                          </span>
                        </div>
                        
                        {/* Match Gauge */}
                        <div className="flex items-center gap-4 bg-slate-50 px-4 py-3 rounded-2xl border border-slate-100">
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Match Confidence</span>
                            <span className="text-lg font-bold text-[#006591]">{cond.confidence}%</span>
                          </div>
                          <div className="w-16 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-[#0ea5e9] to-[#006591] rounded-full"
                              style={{ width: `${cond.confidence}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-1">
                        
                        {/* Clinical Summary */}
                        <div className="md:col-span-7 space-y-4">
                          <div className="space-y-2">
                            <span className="text-xs font-bold text-[#6e7881] block uppercase tracking-wider">Symptomatic Description</span>
                            <p className="text-sm text-[#3e4850] leading-relaxed">{cond.description}</p>
                          </div>

                          <div className="space-y-2 bg-[#eff4ff] p-4 rounded-2xl border border-sky-100/30">
                            <span className="text-xs font-bold text-[#006591] block uppercase tracking-wider">Triage &amp; Timelines</span>
                            <p className="text-sm font-semibold text-slate-800">{cond.urgency}</p>
                          </div>
                        </div>

                        {/* Self Care Guidelines */}
                        <div className="md:col-span-5 space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-100">
                          <span className="text-xs font-bold text-slate-500 block uppercase tracking-wider">Initial Self-Care Remedies</span>
                          <ul className="space-y-2">
                            {cond.selfCare.map((tip, tIdx) => (
                              <li key={tIdx} className="flex items-start gap-2 text-xs text-[#3e4850]">
                                <span className="text-[#006c49] font-bold mt-0.5">·</span>
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                      </div>

                      {/* Specialist recommendation bar & deep match link */}
                      <div className="bg-[#6cf8bb]/10 border border-[#a3f4d5]/50 p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-[#00714d] block uppercase tracking-wider">RECOMMENDED SPECIALTY</span>
                          <p className="text-base font-bold text-[#0b1c30]">Match with a Specialist ({cond.specialistNeeded})</p>
                        </div>
                        <button
                          onClick={() => handleBookDoctor(cond.specialistNeeded)}
                          className="px-5 py-3 bg-[#006591] hover:bg-[#005275] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all outline-none focus:outline-none cursor-pointer"
                        >
                          Find {cond.specialistNeeded} Doctors
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>

                    </motion.div>
                  ))}
                </div>

                {/* General Clinical Guidance Caution Panel */}
                <div className="bg-[#213145]/5 rounded-2xl p-6 border border-slate-200/50 text-[#3e4850] space-y-3">
                  <div className="flex items-center gap-2 text-slate-800 font-bold text-sm uppercase tracking-wide">
                    <AlertCircle className="w-5 h-5 text-[#006591]" />
                    <span>Clinical Disclaimer &amp; Advisories</span>
                  </div>
                  <p className="text-xs leading-relaxed">{lastReport.generalAdvice}</p>
                </div>

              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HIPAA Compliant footer */}
      <footer className="text-center pt-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-50 border border-sky-100 rounded-full">
          <ShieldCheck className="w-4 h-4 text-[#006c49]" />
          <span className="text-[11px] font-semibold text-[#006591] uppercase tracking-wider">HIPAA COMPLIANT ENCRYPTION</span>
        </div>
        <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
          This tool is for informational preview purposes only and does not constitute formal professional medical diagnosis or prescriptive treatments. Always schedule a direct clinic consultation with your physical doctor for definitive testing.
        </p>
      </footer>

    </div>
  );
}
