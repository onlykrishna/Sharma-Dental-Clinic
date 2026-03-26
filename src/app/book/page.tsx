"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, ArrowLeft, Calendar, User, Stethoscope, ClipboardCheck, Info, Loader2 } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Link from "next/link";
import { saveAppointment } from "@/services/appointment.service";

const steps = [
  { id: 1, title: "Select Service", icon: <Stethoscope size={24} /> },
  { id: 2, title: "Choose Specialist", icon: <User size={24} /> },
  { id: 3, title: "Pick Date & Time", icon: <Calendar size={24} /> },
  { id: 4, title: "Patient Details", icon: <Info size={24} /> },
  { id: 5, title: "Confirm", icon: <ClipboardCheck size={24} /> },
];

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    service: "",
    doctor: "",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
  });

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 5));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const handleConfirm = async () => {
    setLoading(true);
    const result = await saveAppointment(formData);
    setLoading(false);
    if (result.success) {
      setIsSuccess(true);
    }
  };

  if (isSuccess) {
    return <SuccessView name={formData.name} phone={formData.phone} />;
  }

  return (
    <main className="min-h-screen pt-32 bg-dental-background">
      <Navbar />
      
      <div className="container mx-auto px-6 max-w-4xl pb-32">
        {/* Progress Bar */}
        <div className="mb-16 bg-white p-8 rounded-dental shadow-sm border border-gray-100 flex justify-between items-center overflow-x-auto gap-4">
          {steps.map((step) => (
            <div key={step.id} className="flex flex-col items-center gap-2 min-w-[100px] relative z-10">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                  currentStep >= step.id ? "bg-primary text-white" : "bg-gray-100 text-gray-400"
                }`}
              >
                {currentStep > step.id ? <Check size={20} /> : step.icon}
              </div>
              <span className={`text-xs font-bold uppercase tracking-widest ${
                currentStep >= step.id ? "text-primary" : "text-gray-400"
              }`}>
                {step.title}
              </span>
            </div>
          ))}
          {/* Connector Line behind steps */}
          <div className="absolute top-[calc(2rem+32px)] left-[10%] right-[10%] h-0.5 bg-gray-100 -z-10 hidden md:block" />
        </div>

        {/* Content Area */}
        <div className="bg-white p-12 rounded-[2rem] shadow-xl border border-gray-100 min-h-[500px] flex flex-col relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <Stethoscope size={200} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-grow flex flex-col"
            >
              <StepContent 
                step={currentStep} 
                formData={formData} 
                setFormData={setFormData}
                onNext={nextStep}
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="mt-12 flex justify-between pt-8 border-t border-gray-100">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center gap-2 font-bold px-8 py-3 rounded-dental transition-all ${
                currentStep === 1 ? "opacity-0 invisible" : "text-primary hover:bg-gray-50"
              }`}
            >
              <ArrowLeft size={20} />
              Back
            </button>
            {currentStep < 5 ? (
              <button
                onClick={nextStep}
                disabled={!isStepComplete(currentStep, formData)}
                className="btn-primary flex items-center gap-2 px-10"
              >
                Next
                <ArrowRight size={20} />
              </button>
            ) : (
              <button 
                onClick={handleConfirm}
                disabled={loading}
                className="btn-success flex items-center gap-2 px-12 text-lg disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : "Confirm Booking"}
                {!loading && <Check size={20} />}
              </button>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

function SuccessView({ name, phone }: { name: string; phone: string }) {
  return (
    <main className="min-h-screen bg-dental-background flex items-center justify-center p-6">
       <div className="bg-white p-12 rounded-[3rem] shadow-2xl max-w-2xl w-full text-center space-y-8 animate-in zoom-in-95 duration-500">
          <div className="w-24 h-24 bg-success text-white rounded-full flex items-center justify-center mx-auto shadow-xl shadow-success/20">
             <Check size={48} strokeWidth={3} />
          </div>
          <div className="space-y-4">
             <h1 className="text-4xl md:text-5xl font-bold text-primary italic">Success!</h1>
             <p className="text-xl text-dental-muted italic">
                Thank you, <span className="text-primary font-bold">{name}</span>. Your appointment has been secured.
             </p>
          </div>
          <div className="bg-primary/5 p-8 rounded-dental border border-secondary/10">
             <p className="text-sm text-dental-muted font-bold tracking-[0.2em] mb-4">NEXT STEPS</p>
             <p className="text-lg italic text-primary leading-relaxed uppercase tracking-tighter">
                Look out for a WhatsApp confirmation on <span className="text-secondary font-bold">{phone}</span> shortly.
             </p>
          </div>
          <Link href="/" className="btn-primary inline-flex mt-8 px-12">Return to Home</Link>
       </div>
    </main>
  );
}

function isStepComplete(step: number, data: any) {
  if (step === 1) return !!data.service;
  if (step === 2) return !!data.doctor;
  if (step === 3) return !!data.date && !!data.time;
  if (step === 4) return !!data.name && !!data.email && !!data.phone;
  return true;
}

function StepContent({ step, formData, setFormData, onNext }: any) {
  switch (step) {
    case 1:
      return <ServiceStep formData={formData} setFormData={setFormData} />;
    case 2:
      return <DoctorStep formData={formData} setFormData={setFormData} />;
    case 3:
      return <DateTimeStep formData={formData} setFormData={setFormData} />;
    case 4:
      return <InfoStep formData={formData} setFormData={setFormData} />;
    case 5:
      return <ConfirmStep formData={formData} />;
    default:
      return null;
  }
}

function ServiceStep({ formData, setFormData }: any) {
  const services = ["General Dentistry", "Cosmetic Dentistry", "Orthodontics", "Dental Implants"];
  return (
    <div className="flex flex-col gap-8">
      <h2 className="text-3xl font-bold text-primary">What do you need help with?</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((s) => (
          <button
            key={s}
            onClick={() => setFormData({ ...formData, service: s })}
            className={`p-6 text-left border-2 rounded-dental transition-all flex items-center justify-between group h-24 ${
              formData.service === s ? "border-primary bg-primary/5 shadow-inner" : "border-gray-100 hover:border-gray-300"
            }`}
          >
            <span className={`text-xl font-bold ${formData.service === s ? "text-primary" : "text-gray-500"}`}>{s}</span>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
               formData.service === s ? "bg-primary border-primary text-white" : "border-gray-200 text-transparent"
            }`}>
              <Check size={16} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function DoctorStep({ formData, setFormData }: any) {
  const doctors = [
    { name: "Dr. R. Sharma", spec: "Principal Dentist, Implantologist" },
    { name: "Dr. Priya V.", spec: "Cosmetic Specialist" },
    { name: "Any Specialist", spec: "Best available slot" },
  ];
  return (
    <div className="flex flex-col gap-8">
      <h2 className="text-3xl font-bold text-primary">Choose your specialist</h2>
      <div className="flex flex-col gap-4">
        {doctors.map((d) => (
          <button
            key={d.name}
            onClick={() => setFormData({ ...formData, doctor: d.name })}
            className={`p-6 text-left border-2 rounded-dental transition-all flex items-center justify-between group ${
              formData.doctor === d.name ? "border-primary bg-primary/5" : "border-gray-100 hover:border-gray-300"
            }`}
          >
            <div>
               <h4 className="text-xl font-bold text-primary mb-1">{d.name}</h4>
               <p className="text-sm text-dental-muted">{d.spec}</p>
            </div>
             <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
               formData.doctor === d.name ? "bg-primary border-primary text-white" : "border-gray-200 text-transparent"
            }`}>
              <Check size={16} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function DateTimeStep({ formData, setFormData }: any) {
  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-3xl font-bold text-primary italic">When would you like to visit?</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
         <div className="flex flex-col gap-4">
            <h4 className="font-bold text-sm uppercase tracking-widest text-dental-muted italic">Select Date</h4>
            <input 
              type="date" 
              className="w-full bg-dental-background p-6 rounded-dental border border-gray-200 text-xl font-bold italic text-primary"
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
         </div>
         <div className="flex flex-col gap-4">
            <h4 className="font-bold text-sm uppercase tracking-widest text-dental-muted italic">Available Slots</h4>
            <div className="grid grid-cols-2 gap-3">
               {["10:00 AM", "11:30 AM", "2:00 PM", "4:30 PM"].map((t) => (
                 <button 
                   key={t}
                   onClick={() => setFormData({ ...formData, time: t })}
                   className={`p-4 rounded-md border-2 text-center font-bold tracking-tighter transition-all ${
                     formData.time === t ? "border-secondary bg-secondary text-white shadow-xl scale-105" : "border-gray-100 hover:border-secondary/30 text-primary"
                   }`}
                 >
                   {t}
                 </button>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}

function InfoStep({ formData, setFormData }: any) {
  const fields = [
    { id: "name", label: "Full Name", type: "text", placeholder: "e.g. Rahul Gupta" },
    { id: "email", label: "Email Address", type: "email", placeholder: "rahul@example.com" },
    { id: "phone", label: "Phone Number", type: "tel", placeholder: "91XXXX-XXXXX" },
  ];
  return (
    <div className="flex flex-col gap-8">
      <h2 className="text-3xl font-bold text-primary">Your Contact Information</h2>
      <div className="grid grid-cols-1 gap-6">
        {fields.map((f) => (
          <div key={f.id} className="flex flex-col gap-2">
            <label className="font-bold text-sm text-primary uppercase italic">{f.label}</label>
            <input
              type={f.type}
              placeholder={f.placeholder}
              className="w-full bg-dental-background p-6 rounded-dental border border-gray-200 focus:border-primary focus:outline-none text-lg transition-all"
              onChange={(e) => setFormData({ ...formData, [f.id]: e.target.value })}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ConfirmStep({ formData }: any) {
  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-3xl font-bold text-primary">Review Your Appointment</h2>
      <div className="bg-dental-background p-10 rounded-dental border border-primary/20 flex flex-col gap-8 relative overflow-hidden group">
         <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
            <ClipboardCheck size={180} />
         </div>

         <div className="grid grid-cols-2 gap-8">
            <ConfirmItem label="Service" val={formData.service} />
            <ConfirmItem label="Doctor" val={formData.doctor} />
            <ConfirmItem label="Date" val={formData.date} />
            <ConfirmItem label="Time" val={formData.time} />
         </div>
         <div className="pt-8 border-t border-gray-200">
            <ConfirmItem label="Patient Name" val={formData.name} />
         </div>
      </div>
      <p className="text-sm text-dental-muted italic text-center">
         By confirming, you agree to our terms of service and clinical privacy policy. 
         Automated WhatsApp reminders will be sent to <b>{formData.phone}</b>.
      </p>
    </div>
  );
}

function ConfirmItem({ label, val }: any) {
  return (
    <div>
      <h5 className="text-xs uppercase tracking-[0.2em] font-bold text-dental-muted mb-1 italic">{label}</h5>
      <p className="text-2xl font-bold text-primary leading-tight">{val || "Not selected"}</p>
    </div>
  );
}
