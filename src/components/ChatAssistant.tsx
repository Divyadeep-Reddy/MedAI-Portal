import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  Bot, 
  User, 
  HelpCircle, 
  RefreshCw, 
  AlertCircle,
  Clock, 
  Activity,
  HeartPulse
} from "lucide-react";
import { ChatMessage } from "../types";

export default function ChatAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    return [
      {
        id: "assistant-welcome",
        role: "assistant",
        content: "Hello! I am your MedAI Companion. I can help with information about symptoms, general wellness advice, or guide your questions. How can I assist you today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const starterQuestions = [
    { label: "Medication Interactions", text: "Are there any known interactions between Ibuprofen and typical multi-symptom cold cold-flu drug capsules?" },
    { label: "Identify Dehydration", text: "What are the early indicator warning signs of dehydration, and how is dehydration calculated?" },
    { label: "Fever Care At Home", text: "What are safe, drug-free home remedies to manage a mild fever in adults?" }
  ];

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setLoading(true);

    try {
      const chatHistory = [...messages, userMsg].map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chatHistory })
      });

      if (!res.ok) {
        throw new Error("Chat assistant failed to respond.");
      }

      const data = await res.json();
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.text || "I was unable to formulate a response. Please check your query.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      const errMsg: ChatMessage = {
        id: `assistant-err-${Date.now()}`,
        role: "assistant",
        content: "Error: I encountered a disruption communicating with the clinical analyzer. Please check your networking or retry.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: "assistant-welcome",
        role: "assistant",
        content: "Hello! I am your MedAI Companion. I can help with information about symptoms, general wellness advice, or guide your questions. How can I assist you today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setInputText("");
  };

  return (
    <div id="chat-assistant-view" className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-220px)] min-h-[580px]">
      
      {/* Sidebar Panel with safety advisories */}
      <section className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[#006591]">
            <span className="p-2 bg-sky-50 rounded-lg">
              <HeartPulse className="w-5 h-5" />
            </span>
            <span className="text-sm font-bold uppercase tracking-wider">Companion AI</span>
          </div>
          <h3 className="text-[#0b1c30] font-bold text-lg">Safe Consultation Guidelines</h3>
          <p className="text-xs text-[#3e4850] leading-relaxed">
            MedAI chat is an instant informational companion. You can consult it about general wellness, medication terms, and standard questions.
          </p>
          <div className="space-y-3 pt-2">
            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Recommended topics</span>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold border border-slate-100">Medication side-effects</span>
              <span className="px-2.5 py-1 bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold border border-slate-100">Nutrition advice</span>
              <span className="px-2.5 py-1 bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold border border-slate-100">First-aid triage</span>
              <span className="px-2.5 py-1 bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold border border-slate-100">General healthcare slang</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 space-y-2 text-slate-400">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase">
            <AlertCircle className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span>NOT AN EMERGENCY OUTLET</span>
          </div>
          <p className="text-[10px] leading-relaxed">
            If you are currently experiencing high-intensity chest conditions, severe sudden bleeding, or sudden speech weakness, dial <b>911</b> or consult local hospital emergency care immediately.
          </p>
        </div>
      </section>

      {/* Primary chat workspace */}
      <section className="lg:col-span-8 bg-white border border-[#bec8d2]/40 rounded-3xl shadow-sm flex flex-col overflow-hidden h-full">
        
        {/* Chat Control Header */}
        <div className="border-b border-slate-100 px-6 py-4 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
            <div>
              <h4 className="font-bold text-sm text-[#0b1c30]">Always-On MedAI Assistant</h4>
              <p className="text-[10px] text-slate-400">Consulting real-time clinical references</p>
            </div>
          </div>
          <button
            onClick={handleResetChat}
            className="p-2 text-[#006591] hover:bg-slate-100 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
            title="Clear current stream history"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Chat
          </button>
        </div>

        {/* Message Feeds Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <AnimatePresence initial={false}>
            {messages.map((m) => {
              const isAssistant = m.role === "assistant";
              return (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-3 max-w-[85%] ${isAssistant ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                >
                  {/* Icon profile */}
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs flex-shrink-0 border ${
                    isAssistant ? "bg-[#e1e0ff] text-[#1407ad] border-[#8d90ff]/20" : "bg-sky-50 text-[#006591] border-sky-100"
                  }`}>
                    {isAssistant ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </span>

                  {/* Body dialog bubble */}
                  <div className="space-y-1">
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      isAssistant 
                        ? "bg-slate-50 text-[#0b1c30] border border-slate-100 rounded-tl-sm font-medium" 
                        : "bg-[#006591] text-white rounded-tr-sm"
                    }`}>
                      <p className="whitespace-pre-line">{m.content}</p>
                    </div>
                    <span className="text-[10px] text-slate-400 block px-1 text-right">{m.timestamp}</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3 mr-auto max-w-[85%]"
            >
              <span className="w-8 h-8 rounded-full bg-[#e1e0ff] text-[#1407ad] flex items-center justify-center text-xs border border-[#8d90ff]/20 animate-pulse">
                <Bot className="w-4 h-4" />
              </span>
              <div className="bg-slate-50 p-4 rounded-2xl rounded-tl-sm border border-slate-100">
                <div id="chat-typing-bubbles" className="flex items-center gap-1 min-h-[16px] px-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Suggested shortcuts block before typing (Shows when only welcome message is present) */}
        {messages.length === 1 && (
          <div className="px-6 pb-2 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Quick Suggestions</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {starterQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q.text)}
                  className="p-3 text-left border border-slate-100 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs text-[#3e4850] transition-colors cursor-pointer"
                >
                  <p className="font-semibold text-slate-800 mb-0.5">{q.label}</p>
                  <p className="text-slate-400 text-[10px] line-clamp-1">{q.text}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input submission bar */}
        <div className="p-4 border-t border-slate-100 bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="flex gap-2"
          >
            <input
              id="input-chat-query"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask anything about medicines, wellness guidelines, first-aid..."
              disabled={loading}
              className="flex-1 px-4 py-3 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-[#006591] outline-none text-[#0b1c30] placeholder-slate-400"
            />
            <button
              id="btn-chat-send"
              type="submit"
              disabled={loading || !inputText.trim()}
              className="p-3 bg-[#006591] hover:bg-[#005275] active:scale-95 disabled:bg-slate-100 disabled:text-slate-300 disabled:scale-100 text-white rounded-xl transition-all flex items-center justify-center cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </section>

    </div>
  );
}
