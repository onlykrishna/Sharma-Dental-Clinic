"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Users, Calendar, AlertCircle, CheckCircle, Search, Filter, Bell, User, X, Plus, Phone, FileText, Clock } from "lucide-react";
import { useState, useMemo } from "react";
import Navbar from "@/components/shared/Navbar";

// Mock data for initial state
const initialAppointments = [
  { id: 1, name: "Rahul Gupta", service: "Dental Implants", date: "2026-03-27", time: "10:00 AM", phone: "9876XXXXXX", status: "confirmed" },
  { id: 2, name: "Anita Roy", service: "Cosmetic Design", date: "2026-03-27", time: "11:30 AM", phone: "9812XXXXXX", status: "pending" },
  { id: 3, name: "Vikram Singh", service: "General Checkup", date: "2026-03-28", time: "04:30 PM", phone: "9910XXXXXX", status: "confirmed" },
];

export default function AdminDashboard() {
  const [isLogged, setIsLogged] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [appointments, setAppointments] = useState(initialAppointments);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  
  // New Patient Form State
  const [newPatient, setNewPatient] = useState({ name: "", service: "General Checkup", phone: "", time: "10:00 AM" });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "krishnamaurya2204@gmail.com" && password === "sharma123") {
      setIsLogged(true);
    } else {
      alert("Unauthorized Access Attempted. Credentials do not match medical clearance.");
    }
  };

  const filteredAppointments = useMemo(() => {
    return appointments.filter(apt => 
      apt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.phone.includes(searchQuery)
    );
  }, [appointments, searchQuery]);

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    const id = appointments.length + 1;
    const date = new Date().toISOString().split('T')[0];
    setAppointments([...appointments, { ...newPatient, id, date, status: "pending" }]);
    setIsAddModalOpen(false);
    setNewPatient({ name: "", service: "General Checkup", phone: "", time: "10:00 AM" });
  };

  if (!isLogged) {
    return (
      <main className="min-h-screen bg-primary flex items-center justify-center p-6 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl p-12 relative z-10 text-center"
        >
          <div className="mb-10">
            <span className="text-secondary text-5xl mb-6 inline-block">✦</span>
            <h1 className="text-3xl font-bold font-serif text-primary italic lowercase tracking-tight">Clinical Login</h1>
            <p className="text-dental-muted text-xs font-bold uppercase tracking-widest mt-2">Sharma Dental Clinic Admin</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6 text-left">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-dental-muted ml-1">Clinical ID (Email)</label>
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="krishnamaurya2204@gmail.com"
                className="w-full border border-gray-100 rounded-dental px-6 py-4 focus:border-secondary outline-none transition-all placeholder:text-gray-300"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-dental-muted ml-1">Secret Access Key</label>
              <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-gray-100 rounded-dental px-6 py-4 focus:border-secondary outline-none transition-all placeholder:text-gray-300"
              />
            </div>
            <button type="submit" className="w-full btn-success py-5 rounded-dental shadow-xl shadow-success/20 font-bold uppercase tracking-widest text-xs mt-4">
              Authorize Access
            </button>
          </form>

          <p className="mt-10 text-[10px] text-dental-muted uppercase tracking-widest font-light">
            * Restricted access for authorized clinical personnel only.
          </p>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-dental-background">
      <Navbar />
      
      <div className="pt-32 container mx-auto px-6 pb-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
           <div>
              <h1 className="text-4xl font-bold text-primary italic lowercase tracking-tight">Clinical Dashboard</h1>
              <p className="text-dental-muted font-light italic mt-1 uppercase text-sm tracking-widest">Sharma Dental Clinic Operations</p>
           </div>
           
            <div className="flex gap-4">
              <button 
                onClick={() => alert("Central Notification Hub: 0 unread clinical alerts.")}
                className="bg-white p-4 rounded-dental shadow-sm border border-gray-100 relative hover:bg-gray-50 transition-all"
              >
                 <Bell size={20} className="text-primary" />
                 <span className="absolute top-3 right-3 w-2 h-2 bg-secondary rounded-full" />
              </button>
              <div className="bg-primary text-white px-6 py-4 rounded-dental flex flex-col items-end gap-1 shadow-xl">
                 <div className="flex items-center gap-3 font-bold">
                    <User size={18} />
                    Portal Active
                 </div>
                 <p className="text-[10px] opacity-60 font-bold uppercase tracking-widest leading-none">
                    {email}
                 </p>
              </div>
            </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
           <StatCard icon={<Users />} label="Total Patients" val={appointments.length + 1245} trend="+12% this month" />
           <StatCard icon={<Calendar />} label="Today's Bookings" val={`0${appointments.length}`} trend={`${appointments.filter(a => a.status === 'confirmed').length} confirmed`} />
           <StatCard icon={<AlertCircle />} label="Urgent Alerts" val="02" trend="Emergency requests" color="text-secondary" />
        </div>

        {/* Main Interface */}
        <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden">
           {/* Toolbar */}
           <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row justify-between gap-6 bg-gray-50/50">
              <div className="relative flex-grow max-w-md">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dental-muted" size={18} />
                 <input 
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder="Search patients, services, or phone..." 
                   className="w-full bg-white border border-gray-200 rounded-dental pl-12 pr-6 py-3 focus:outline-none focus:border-primary transition-all shadow-sm focus:shadow-md"
                 />
              </div>
               <div className="flex gap-4">
                 <button className="flex items-center gap-2 font-bold text-sm uppercase tracking-widest border border-gray-200 px-6 py-3 rounded-dental hover:bg-white transition-all shrink-0">
                    <Filter size={18} />
                    Filter
                 </button>
                 <button 
                   onClick={() => setIsAddModalOpen(true)}
                   className="btn-primary text-sm flex items-center justify-center gap-2 py-3 px-8 shrink-0 whitespace-nowrap shadow-lg shadow-primary/20"
                 >
                    <Plus size={18} />
                    Add Patient Manually
                 </button>
              </div>
           </div>

           {/* Appointment Table */}
           <div className="overflow-x-auto">
              <table className="w-full text-left">
                 <thead>
                    <tr className="bg-dental-background text-dental-muted text-xs uppercase tracking-[0.2em] font-bold">
                       <th className="px-10 py-6">Patient Name</th>
                       <th className="px-10 py-6">Service Requested</th>
                       <th className="px-10 py-6">Appointment Time</th>
                       <th className="px-10 py-6">Status</th>
                       <th className="px-10 py-6 text-right">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100">
                    {filteredAppointments.map((apt) => (
                       <tr key={apt.id} className="hover:bg-gray-50 transition-colors group">
                          <td className="px-10 py-6">
                             <p className="font-bold text-primary italic text-lg">{apt.name}</p>
                             <p className="text-xs text-dental-muted font-bold tracking-widest uppercase opacity-50">{apt.phone}</p>
                          </td>
                          <td className="px-10 py-6 text-dental-muted font-bold italic">{apt.service}</td>
                          <td className="px-10 py-6">
                             <p className="font-bold text-primary">{apt.time}</p>
                             <p className="text-xs text-dental-muted italic">{apt.date}</p>
                          </td>
                          <td className="px-10 py-6">
                             <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-widest ${
                                apt.status === "confirmed" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700 underline"
                             }`}>
                                {apt.status === "confirmed" && <CheckCircle size={14} />}
                                {apt.status}
                             </span>
                          </td>
                          <td className="px-10 py-6 text-right">
                             <button 
                               onClick={() => setSelectedPatient(apt)}
                               className="text-secondary font-bold text-sm uppercase tracking-widest hover:underline px-4 py-2 border border-secondary/20 rounded-md bg-secondary/5 transition-all hover:bg-secondary/10"
                             >
                                View Full Chart
                             </button>
                          </td>
                       </tr>
                    ))}
                    {filteredAppointments.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-10 py-20 text-center text-dental-muted italic text-lg">
                           No clinical records found matching your search criteria.
                        </td>
                      </tr>
                    )}
                 </tbody>
              </table>
           </div>
        </div>
      </div>

      {/* Add Patient Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[2rem] w-full max-w-lg shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="bg-primary text-white p-8 flex justify-between items-center italic">
                <h3 className="text-2xl font-bold">Manual Patient Intake</h3>
                <button onClick={() => setIsAddModalOpen(false)}><X size={24} /></button>
              </div>
              <form onSubmit={handleAddPatient} className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-dental-muted">Patient Name</label>
                  <input 
                    required 
                    value={newPatient.name}
                    onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                    placeholder="e.g. Samuel Jackson" 
                    className="w-full border border-gray-200 rounded-dental px-4 py-3 outline-none focus:border-primary"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-dental-muted">Service</label>
                    <select 
                      value={newPatient.service}
                      onChange={(e) => setNewPatient({...newPatient, service: e.target.value})}
                      className="w-full border border-gray-200 rounded-dental px-4 py-3 outline-none focus:border-primary bg-white"
                    >
                      <option>General Checkup</option>
                      <option>Dental Implants</option>
                      <option>Cosmetic Design</option>
                      <option>Orthodontics</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-dental-muted">Time</label>
                    <input 
                      type="time" 
                      value={newPatient.time}
                      onChange={(e) => setNewPatient({...newPatient, time: e.target.value})}
                      className="w-full border border-gray-200 rounded-dental px-4 py-3 outline-none focus:border-primary"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-dental-muted">Phone Number</label>
                  <input 
                    required 
                    value={newPatient.phone}
                    onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
                    placeholder="9876XXXXXX" 
                    className="w-full border border-gray-200 rounded-dental px-4 py-3 outline-none focus:border-primary"
                  />
                </div>
                <button type="submit" className="btn-primary w-full py-4 text-sm uppercase tracking-widest shadow-xl shadow-primary/20">
                  Register Patient & Save
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Patient Detail / View Chart Modal */}
      <AnimatePresence>
        {selectedPatient && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedPatient(null)} className="absolute inset-0 bg-primary/60 backdrop-blur-md" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-[2rem] w-full max-w-2xl shadow-2xl relative z-10 overflow-hidden">
               <div className="p-10 flex flex-col items-center text-center space-y-6">
                  <div className="w-24 h-24 bg-dental-background rounded-full flex items-center justify-center text-primary italic font-bold text-3xl shadow-inner uppercase">
                     {selectedPatient.name.charAt(0)}
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-4xl font-bold text-primary italic">{selectedPatient.name}</h2>
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-dental-muted">{selectedPatient.service} Case #2026-0{selectedPatient.id}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-8 w-full py-10 border-y border-gray-100">
                     <div className="flex items-center gap-4 text-left">
                        <div className="p-3 bg-secondary/10 rounded-full text-secondary"><Phone size={20}/></div>
                        <div>
                          <p className="text-[10px] uppercase font-bold text-dental-muted tracking-widest">Contact</p>
                          <p className="font-bold text-primary">{selectedPatient.phone}</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-4 text-left">
                        <div className="p-3 bg-secondary/10 rounded-full text-secondary"><Clock size={20}/></div>
                        <div>
                          <p className="text-[10px] uppercase font-bold text-dental-muted tracking-widest">Next Appointment</p>
                          <p className="font-bold text-primary">{selectedPatient.date} | {selectedPatient.time}</p>
                        </div>
                     </div>
                  </div>

                  <div className="w-full text-left space-y-4">
                     <p className="text-xs font-bold uppercase tracking-widest text-dental-muted mb-4">Clinical History Notes</p>
                     <div className="bg-dental-background p-6 rounded-dental italic text-dental-muted text-sm leading-relaxed">
                        Patient reports minor sensitivity in lower left molar. Diagnostic X-ray required for suspected caries. Previous history of professional scaling 6 months ago. Oral hygiene remains good.
                     </div>
                  </div>

                  <div className="flex gap-4 w-full pt-6">
                     <button className="flex-grow btn-outline flex items-center justify-center gap-2 py-4">
                        <FileText size={18} />
                        Update Clinical Chart
                     </button>
                     <button onClick={() => setSelectedPatient(null)} className="px-8 font-bold text-primary italic uppercase tracking-widest text-xs">
                        Close Record
                     </button>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}

function StatCard({ icon, label, val, trend, color = "text-primary" }: any) {
  return (
    <button 
      className="bg-white p-10 rounded-dental shadow-sm border border-gray-100 hover:shadow-lg transition-all transform hover:-translate-y-1 text-left w-full group overflow-hidden relative"
    >
       <div className="w-14 h-14 bg-dental-background rounded-full flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
          {icon}
       </div>
       <h4 className="text-sm font-bold text-dental-muted uppercase tracking-widest mb-2 italic">{label}</h4>
       <p className={`text-4xl font-bold ${color} italic tracking-tighter mb-4`}>{val}</p>
       <p className="text-xs font-bold text-green-600 bg-green-50 inline-block px-3 py-1 rounded-full uppercase tracking-widest">{trend}</p>
    </button>
  );
}
