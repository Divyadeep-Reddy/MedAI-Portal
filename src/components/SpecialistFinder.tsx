import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, 
  Search, 
  MapPin, 
  ShieldAlert, 
  Calendar, 
  Clock, 
  Star, 
  ShieldCheck, 
  CheckCircle2, 
  X, 
  Video, 
  SlidersHorizontal,
  Plus
} from "lucide-react";
import { Specialist, Appointment } from "../types";

// Pre-seeded medical specialists
const PRE_SEEDED_DOCTORS: Specialist[] = [
  {
    id: "doc-1",
    name: "Dr. Helen Vance",
    specialty: "Neurologist",
    rating: 4.9,
    reviewsCount: 148,
    experienceYears: 16,
    hospital: "MetroHealth Neurological Center",
    location: "MetroHealth Campus, Room 402",
    onlineConsult: true,
    insuranceAccepted: ["BlueCross", "Aetna", "UnitedHealth", "Cigna"],
    availability: ["Monday 09:00 AM", "Monday 11:30 AM", "Wednesday 02:00 PM", "Thursday 04:30 PM"],
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCS2KZdTO55fUioo8pQlfpF3JShWdrkizdIX569QIevci4Tlvw7MTtwErZBlTdDMkyrQo3w8bSWVzM9E1Aab2efI57ZZGLMyiHnRglqI48i57Yq6-13OLSYTygq4Dy03GRqx13jVrbrnRfy7kJ8FGS7JlEjXV7XqYbGvHdN2cI_RQl6Q9mNZHxed3iEIzLcvVc3J62Ug4omISZiPW6rEi_p4dCxzgDNZzJiUm14UnJoAr-yTreXuxJeljHhB4L3FpFmTNLrKQLbMHA"
  },
  {
    id: "doc-2",
    name: "Dr. Robert Chen",
    specialty: "Orthopedic Specialist",
    rating: 4.8,
    reviewsCount: 92,
    experienceYears: 12,
    hospital: "BioLabs Bone & Joint Pavilion",
    location: "BioLabs East Tower, Floor 2",
    onlineConsult: false,
    insuranceAccepted: ["BlueCross", "UnitedHealth", "Medicare"],
    availability: ["Tuesday 10:00 AM", "Tuesday 01:30 PM", "Friday 09:30 AM"],
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCS2KZdTO55fUioo8pQlfpF3JShWdrkizdIX569QIevci4Tlvw7MTtwErZBlTdDMkyrQo3w8bSWVzM9E1Aab2efI57ZZGLMyiHnRglqI48i57Yq6-13OLSYTygq4Dy03GRqx13jVrbrnRfy7kJ8FGS7JlEjXV7XqYbGvHdN2cI_RQl6Q9mNZHxed3iEIzLcvVc3J62Ug4omISZiPW6rEi_p4dCxzgDNZzJiUm14UnJoAr-yTreXuxJeljHhB4L3FpFmTNLrKQLbMHA"
  },
  {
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
    availability: ["Wednesday 08:30 AM", "Thursday 11:00 AM", "Thursday 02:30 PM"],
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCS2KZdTO55fUioo8pQlfpF3JShWdrkizdIX569QIevci4Tlvw7MTtwErZBlTdDMkyrQo3w8bSWVzM9E1Aab2efI57ZZGLMyiHnRglqI48i57Yq6-13OLSYTygq4Dy03GRqx13jVrbrnRfy7kJ8FGS7JlEjXV7XqYbGvHdN2cI_RQl6Q9mNZHxed3iEIzLcvVc3J62Ug4omISZiPW6rEi_p4dCxzgDNZzJiUm14UnJoAr-yTreXuxJeljHhB4L3FpFmTNLrKQLbMHA"
  },
  {
    id: "doc-4",
    name: "Dr. James Peterson",
    specialty: "Physical Therapist",
    rating: 4.75,
    reviewsCount: 84,
    experienceYears: 9,
    hospital: "SwiftMed Sports & Ortho Therapy",
    location: "SwiftMed Plaza, Suite A",
    onlineConsult: true,
    insuranceAccepted: ["Aetna", "UnitedHealth", "Humana"],
    availability: ["Monday 02:00 PM", "Wednesday 10:30 AM", "Friday 04:00 PM"],
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCS2KZdTO55fUioo8pQlfpF3JShWdrkizdIX569QIevci4Tlvw7MTtwErZBlTdDMkyrQo3w8bSWVzM9E1Aab2efI57ZZGLMyiHnRglqI48i57Yq6-13OLSYTygq4Dy03GRqx13jVrbrnRfy7kJ8FGS7JlEjXV7XqYbGvHdN2cI_RQl6Q9mNZHxed3iEIzLcvVc3J62Ug4omISZiPW6rEi_p4dCxzgDNZzJiUm14UnJoAr-yTreXuxJeljHhB4L3FpFmTNLrKQLbMHA"
  },
  {
    id: "doc-5",
    name: "Dr. Alyssa Ross",
    specialty: "Cardiologist",
    rating: 4.92,
    reviewsCount: 165,
    experienceYears: 18,
    hospital: "MetroHealth Heart Association",
    location: "MetroHealth East Wing, Floor 5",
    onlineConsult: false,
    insuranceAccepted: ["BlueCross", "Aetna", "UnitedHealth", "Medicare"],
    availability: ["Tuesday 09:00 AM", "Thursday 01:00 PM"],
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCS2KZdTO55fUioo8pQlfpF3JShWdrkizdIX569QIevci4Tlvw7MTtwErZBlTdDMkyrQo3w8bSWVzM9E1Aab2efI57ZZGLMyiHnRglqI48i57Yq6-13OLSYTygq4Dy03GRqx13jVrbrnRfy7kJ8FGS7JlEjXV7XqYbGvHdN2cI_RQl6Q9mNZHxed3iEIzLcvVc3J62Ug4omISZiPW6rEi_p4dCxzgDNZzJiUm14UnJoAr-yTreXuxJeljHhB4L3FpFmTNLrKQLbMHA"
  }
];

interface SpecialistFinderProps {
  specialtyFilter: string;
  onClearSpecialtyFilter: () => void;
  appointments: Appointment[];
  onBookAppointment: (appt: Appointment) => void;
  onCancelAppointment: (id: string) => void;
}

export default function SpecialistFinder({
  specialtyFilter,
  onClearSpecialtyFilter,
  appointments,
  onBookAppointment,
  onCancelAppointment
}: SpecialistFinderProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState(specialtyFilter || "");
  const [onlyOnline, setOnlyOnline] = useState(false);
  const [selectedInsurance, setSelectedInsurance] = useState("");
  const [bookingDoc, setBookingDoc] = useState<Specialist | null>(null);

  // Booking details state
  const [selectedSlot, setSelectedSlot] = useState("");
  const [visitReason, setVisitReason] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Synchronize dynamic filter when changed externally from Symptom Checker
  useEffect(() => {
    if (specialtyFilter) {
      setSelectedSpecialty(specialtyFilter);
    }
  }, [specialtyFilter]);

  const specialties = [
    "All Specialties",
    "Primary Care Doctor",
    "Neurologist",
    "Orthopedic Specialist",
    "Physical Therapist",
    "Cardiologist"
  ];

  const insurances = ["All Insurances", "BlueCross", "Aetna", "UnitedHealth", "Cigna", "Medicare", "Humana"];

  // Perform search and filter loops
  const filteredDoctors = PRE_SEEDED_DOCTORS.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.hospital.toLowerCase().includes(searchTerm.toLowerCase());
    
    const normSelectedSpec = selectedSpecialty === "All Specialties" ? "" : selectedSpecialty;
    const matchesSpecialty = !normSelectedSpec || doc.specialty.toLowerCase().includes(normSelectedSpec.toLowerCase()) || normSelectedSpec.toLowerCase().includes(doc.specialty.toLowerCase());
    
    const matchesOnline = !onlyOnline || doc.onlineConsult;
    
    const normSelectedIns = selectedInsurance === "All Insurances" ? "" : selectedInsurance;
    const matchesInsurance = !normSelectedIns || doc.insuranceAccepted.includes(normSelectedIns);

    return matchesSearch && matchesSpecialty && matchesOnline && matchesInsurance;
  });

  const handleOpenBooking = (doc: Specialist) => {
    setBookingDoc(doc);
    setSelectedSlot(doc.availability[0] || "");
    setVisitReason("");
    setBookingSuccess(false);
  };

  const submitAppointmentBook = () => {
    if (!bookingDoc || !selectedSlot) return;

    // Slots generally include formatted Day + Time, e.g., "Monday 11:30 AM"
    const splitSlot = selectedSlot.split(" ");
    const date = splitSlot[0];
    const time = splitSlot.slice(1).join(" ");

    const newAppt: Appointment = {
      id: `appt-${Date.now()}`,
      specialist: bookingDoc,
      date: date || "Next Week Monday",
      time: time || "09:00 AM",
      reason: visitReason || "Consultation regarding recent symptom checks",
      status: "Confirmed" // Automatically approved in MedAI Portal simulations
    };

    onBookAppointment(newAppt);
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingDoc(null);
      setBookingSuccess(false);
    }, 2000);
  };

  return (
    <div id="specialist-finder-view" className="space-y-10 pb-12 max-w-7xl mx-auto px-4">
      
      {/* Search and Filters Header Widget */}
      <section className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-bold text-xl text-[#0b1c30]">Match with Certified Board Specialists</h3>
            <p className="text-sm text-[#3e4850]">All doctors are verified, HIPAA encrypted, and match hospital networks.</p>
          </div>
          {specialtyFilter && (
            <div className="px-4 py-2 bg-[#6cf8bb]/20 text-[#00714d] border border-[#a3f4d5] rounded-xl text-xs font-semibold flex items-center gap-2 self-start md:self-center">
              <span>Filtering for <b>{specialtyFilter}</b></span>
              <button
                onClick={() => {
                  setSelectedSpecialty("");
                  onClearSpecialtyFilter();
                }}
                className="text-[#00714d] hover:text-[#002113] font-bold cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Dynamic Filters Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-4 relative">
            <Search className="w-4.5 h-4.5 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              id="input-doc-search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search doctor names or hospitals..."
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-1 focus:ring-[#006591]"
            />
          </div>

          <div className="lg:col-span-3">
            <select
              id="select-specialty"
              value={selectedSpecialty}
              onChange={(e) => {
                setSelectedSpecialty(e.target.value);
                if (e.target.value === "All Specialties") onClearSpecialtyFilter();
              }}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-[#0b1c30] focus:ring-1 focus:ring-[#006591]"
            >
              {specialties.map((spec, i) => (
                <option key={i} value={spec}>{spec}</option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <select
              id="select-insurance"
              value={selectedInsurance}
              onChange={(e) => setSelectedInsurance(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-[#0b1c30] focus:ring-1 focus:ring-[#006591]"
            >
              {insurances.map((ins, i) => (
                <option key={i} value={ins}>{ins}</option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2 flex items-center justify-start xl:justify-center">
            <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-[#3e4850] select-none">
              <input
                id="checkbox-online-consult"
                type="checkbox"
                checked={onlyOnline}
                onChange={(e) => setOnlyOnline(e.target.checked)}
                className="rounded text-[#006591] focus:ring-[#006591] w-4.5 h-4.5 border-slate-300 bg-slate-50"
              />
              <span>Online consultations</span>
            </label>
          </div>
        </div>
      </section>

      {/* Grid listing of doctors matching criteria */}
      <section className="space-y-6">
        <h4 className="font-bold text-lg text-[#0b1c30]">Available Specialties ({filteredDoctors.length})</h4>
        
        {filteredDoctors.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm space-y-3">
            <Users className="w-12 h-12 text-[#6e7881] mx-auto opacity-30" />
            <h5 className="font-bold text-[#0b1c30]">No doctors found</h5>
            <p className="text-sm text-slate-400 max-w-md mx-auto">We couldn't match doctors with your search selection. Try altering the specialty or insurance parameters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doc) => (
              <motion.div
                key={doc.id}
                layoutId={`doc-card-${doc.id}`}
                className="bg-white border border-[#bec8d2]/30 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#006591]/20 transition-all duration-300 space-y-6"
              >
                {/* Doctor Identity Header */}
                <div className="flex gap-4 items-start">
                  <div className="w-14 h-14 rounded-full border border-slate-200 overflow-hidden relative flex-shrink-0 bg-slate-50">
                    <img src={doc.avatar} alt={doc.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-base flex items-center gap-1.5">{doc.name}</h5>
                    <p className="text-xs font-semibold text-[#006591] uppercase tracking-wider">{doc.specialty}</p>
                    <p className="text-xs text-[#3e4850] mt-1">{doc.hospital}</p>
                  </div>
                </div>

                {/* Rating details & experience stats */}
                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-center">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Experience</span>
                    <span className="text-sm font-bold text-[#0b1c30]">{doc.experienceYears} Years</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Satisfaction</span>
                    <span className="text-sm font-bold text-[#0b1c30] flex items-center justify-center gap-1 mt-0.5">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {doc.rating}
                    </span>
                  </div>
                </div>

                {/* Accept Insurance tags and Consultation info */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#3e4850]">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span className="line-clamp-1">{doc.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#3e4850]">
                    {doc.onlineConsult ? (
                      <>
                        <Video className="w-3.5 h-3.5 text-[#00714d]" />
                        <span className="text-[#00714d] font-semibold">Video Consult Available</span>
                      </>
                    ) : (
                      <>
                        <ShieldAlert className="w-3.5 h-3.5 text-[#6e7881]" />
                        <span>Physical Clinic Only</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Active Booking Trigger Button */}
                <button
                  id={`btn-book-doctor-${doc.id}`}
                  onClick={() => handleOpenBooking(doc)}
                  className="w-full py-3 bg-[#eff4ff] hover:bg-[#006591] hover:text-white text-[#006591] font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  Schedule Visit
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Booked Appointments Listing (Immersive State History) */}
      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-8 space-y-6">
        <h4 className="font-bold text-lg text-[#0b1c30] flex items-center gap-2">
          <Calendar className="w-5 h-5 text-[#006591]" />
          Your Scheduled Appointments ({appointments.length})
        </h4>

        {appointments.length === 0 ? (
          <p className="text-sm text-slate-400 italic">No appointments booked yet. Discover specialists above to secure standard consultation slots.</p>
        ) : (
          <div className="space-y-4">
            {appointments.map((appt) => (
              <motion.div
                key={appt.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-slate-50 border border-slate-100">
                    <img src={appt.specialist.avatar} alt={appt.specialist.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-slate-900 text-sm md:text-base">{appt.specialist.name}</p>
                    <p className="text-xs font-semibold text-[#006591]">{appt.specialist.specialty}</p>
                    <div className="flex flex-wrap gap-4 text-xs text-[#3e4850] pt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {appt.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {appt.time}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className="px-3 py-1 bg-[#e6fcf4] text-[#00714d] border border-[#a3f4d5] rounded-lg text-xs font-bold">
                    Confirmed
                  </span>
                  <button
                    id={`btn-cancel-appt-${appt.id}`}
                    onClick={() => onCancelAppointment(appt.id)}
                    className="p-2 hover:bg-rose-50 rounded-xl text-rose-600 transition-colors cursor-pointer"
                    title="Cancel Appointment"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Appointment Booking Modal */}
      <AnimatePresence>
        {bookingDoc && (
          <div className="fixed inset-0 bg-[#0b1c30]/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-6 relative overflow-hidden"
            >
              <button
                onClick={() => setBookingDoc(null)}
                className="p-1.5 absolute right-4 top-4 text-slate-400 hover:bg-slate-50 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#006591]">
                  <Calendar className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Appointment Request</span>
                </div>
                <h4 className="text-lg font-bold text-[#0b1c30]">Confirm Booking with {bookingDoc.name}</h4>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex gap-3.5">
                  <img src={bookingDoc.avatar} alt="" className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h5 className="font-bold text-sm text-slate-900">{bookingDoc.name}</h5>
                    <p className="text-xs text-[#006591] font-semibold">{bookingDoc.specialty}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{bookingDoc.hospital}</p>
                  </div>
                </div>
              </div>

              {!bookingSuccess ? (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Select Available Standard Slot</label>
                    <div className="grid grid-cols-2 gap-2">
                      {bookingDoc.availability.map((slot, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`p-2.5 rounded-xl text-xs font-semibold border transition-all text-left ${
                            selectedSlot === slot 
                              ? "bg-sky-50 border-[#006591] text-[#006591]" 
                              : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                          } cursor-pointer`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Reason for Appointment</label>
                    <textarea
                      id="input-appt-reason"
                      value={visitReason}
                      onChange={(e) => setVisitReason(e.target.value)}
                      placeholder="e.g. Discuss lingering muscle aches and strain recorded from symptom checklist."
                      rows={3}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-1 focus:ring-[#006591] outline-none text-[#0b1c30]"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      id="btn-confirm-appt"
                      onClick={submitAppointmentBook}
                      disabled={!selectedSlot}
                      className="w-full py-4.5 bg-[#006591] hover:bg-[#005275] hover:shadow-lg text-white font-bold text-sm rounded-xl transition-all cursor-pointer"
                    >
                      Confirm Appointment Booking
                    </button>
                  </div>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <span className="w-14 h-14 bg-[#e6fcf4] border border-[#a3f4d5] text-[#00714d] rounded-full inline-flex items-center justify-center font-bold">
                    ✓
                  </span>
                  <div className="space-y-1">
                    <h5 className="font-bold text-slate-900 text-base">Booking Confirmed!</h5>
                    <p className="text-xs text-slate-400">Appointment is securely booked and recorded.</p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
