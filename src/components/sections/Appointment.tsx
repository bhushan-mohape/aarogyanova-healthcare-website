import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  CalendarCheck,
  Stethoscope,
  UserRound,
  MessagesSquare,
  Download,
  CalendarPlus,
  ShieldCheck,
} from "lucide-react";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { doctors } from "../../data/doctors";
import { services } from "../../data/services";

const journeyPoints = [
  "Easy booking",
  "Experienced specialists",
  "Personalized consultation",
  "Follow-up support",
];

const steps = ["Personal Details", "Appointment", "Confirmation"];

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  department: string;
  doctorId: string;
  date: string;
  time: string;
  patientType: string;
  reason: string;
}

const initialForm: FormState = {
  fullName: "",
  phone: "",
  email: "",
  department: "",
  doctorId: "",
  date: "",
  time: "",
  patientType: "New Patient",
  reason: "",
};

function generateAppointmentId() {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ANV-2026-${rand}`;
}

export function Appointment() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<{ id: string; doctor: string } | null>(null);

  const currentStep = useMemo(() => {
    if (submitted) return 2;
    if (form.fullName && form.phone && form.email) return 1;
    return 0;
  }, [form, submitted]);

  const selectedDoctor = doctors.find((d) => d.id === form.doctorId);

  const update = (field: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required";
    if (!/^[\d+\-\s]{7,15}$/.test(form.phone.trim())) next.phone = "Enter a valid phone number";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Enter a valid email";
    if (!form.department) next.department = "Select a department";
    if (!form.date) next.date = "Select a date";
    if (!form.time) next.time = "Select a time";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted({
      id: generateAppointmentId(),
      doctor: selectedDoctor?.name ?? "Our next available specialist",
    });
  };

  const resetForm = () => {
    setForm(initialForm);
    setSubmitted(null);
  };

  return (
    <section id="appointment" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <Container className="grid gap-0 overflow-hidden rounded-[32px] shadow-premium-lg lg:grid-cols-[0.85fr_1.15fr]">
        {/* LEFT dark panel */}
        <Reveal className="relative flex flex-col justify-between bg-gradient-navy p-9 sm:p-12">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-teal-400/20 blur-[100px]"
            aria-hidden="true"
          />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-white/5 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-cyan-300">
              GET STARTED
            </span>
            <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Your Health Journey Starts Here.
            </h2>
            <ul className="mt-8 space-y-4">
              {journeyPoints.map((point) => (
                <li key={point} className="flex items-center gap-3 text-white/85">
                  <CheckCircle2 size={20} className="shrink-0 text-teal-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mt-12 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <ShieldCheck size={22} className="shrink-0 text-cyan-300" />
            <p className="text-xs text-white/70">
              Your information is kept confidential and used only to coordinate your visit.
            </p>
          </div>
        </Reveal>

        {/* RIGHT form panel */}
        <Reveal delay={0.1} className="bg-white p-7 sm:p-12">
          {/* Progress indicator */}
          <ol className="mb-9 flex items-center justify-between gap-2" aria-label="Booking progress">
            {steps.map((label, i) => (
              <li key={label} className="flex flex-1 items-center gap-2 last:flex-none">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors duration-300 ${
                      i <= currentStep ? "bg-teal-500 text-white" : "bg-lightblue text-charcoal-600"
                    }`}
                  >
                    {i < currentStep ? <CheckCircle2 size={16} /> : `0${i + 1}`}
                  </span>
                  <span
                    className={`hidden text-xs font-medium sm:block ${
                      i <= currentStep ? "text-navy-900" : "text-charcoal-600/60"
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <span className={`h-px flex-1 ${i < currentStep ? "bg-teal-500" : "bg-navy-900/10"}`} />
                )}
              </li>
            ))}
          </ol>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 14 }}
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500"
                >
                  <CheckCircle2 size={32} />
                </motion.span>
                <h3 className="mt-5 font-display text-xl font-bold text-navy-900 sm:text-2xl">
                  Appointment Request Confirmed
                </h3>
                <p className="mt-2 text-sm text-charcoal-600">We'll send a confirmation SMS &amp; email shortly.</p>

                <div className="mx-auto mt-7 max-w-sm rounded-2xl border border-navy-900/8 bg-lightblue/50 p-5 text-left">
                  <div className="flex items-center justify-between border-b border-navy-900/8 pb-3">
                    <span className="text-xs font-medium text-charcoal-600">Appointment ID</span>
                    <span className="font-display text-sm font-bold text-navy-900">{submitted.id}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-navy-900/8 py-3">
                    <span className="text-xs font-medium text-charcoal-600">Doctor</span>
                    <span className="text-sm font-semibold text-navy-900">{submitted.doctor}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-navy-900/8 py-3">
                    <span className="text-xs font-medium text-charcoal-600">Date</span>
                    <span className="text-sm font-semibold text-navy-900">{form.date || "To be confirmed"}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3">
                    <span className="text-xs font-medium text-charcoal-600">Time</span>
                    <span className="text-sm font-semibold text-navy-900">{form.time || "To be confirmed"}</span>
                  </div>
                </div>

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button variant="secondary" icon={<CalendarPlus size={16} />} iconPosition="left">
                    Add to Calendar
                  </Button>
                  <Button variant="dark" icon={<Download size={16} />} iconPosition="left">
                    Download Confirmation
                  </Button>
                </div>
                <button onClick={resetForm} className="mt-6 text-sm font-medium text-teal-600 hover:underline">
                  Book another appointment
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={onSubmit}
                noValidate
                className="space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full Name" error={errors.fullName} htmlFor="fullName">
                    <input
                      id="fullName"
                      value={form.fullName}
                      onChange={(e) => update("fullName", e.target.value)}
                      className={inputClass(!!errors.fullName)}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </Field>
                  <Field label="Phone" error={errors.phone} htmlFor="phone">
                    <input
                      id="phone"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      className={inputClass(!!errors.phone)}
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      inputMode="tel"
                    />
                  </Field>
                </div>

                <Field label="Email" error={errors.email} htmlFor="email">
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    className={inputClass(!!errors.email)}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </Field>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Department" error={errors.department} htmlFor="department">
                    <select
                      id="department"
                      value={form.department}
                      onChange={(e) => update("department", e.target.value)}
                      className={inputClass(!!errors.department)}
                    >
                      <option value="">Select department</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Doctor (optional)" htmlFor="doctorId">
                    <select
                      id="doctorId"
                      value={form.doctorId}
                      onChange={(e) => update("doctorId", e.target.value)}
                      className={inputClass(false)}
                    >
                      <option value="">Any available specialist</option>
                      {doctors.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name} — {d.specialty}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Date" error={errors.date} htmlFor="date">
                    <input
                      id="date"
                      type="date"
                      value={form.date}
                      onChange={(e) => update("date", e.target.value)}
                      className={inputClass(!!errors.date)}
                    />
                  </Field>
                  <Field label="Time" error={errors.time} htmlFor="time">
                    <input
                      id="time"
                      type="time"
                      value={form.time}
                      onChange={(e) => update("time", e.target.value)}
                      className={inputClass(!!errors.time)}
                    />
                  </Field>
                </div>

                <Field label="Patient Type" htmlFor="patientType">
                  <div className="flex gap-3">
                    {["New Patient", "Returning Patient"].map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => update("patientType", type)}
                        className={`flex-1 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                          form.patientType === type
                            ? "border-teal-500 bg-teal-500/10 text-teal-700"
                            : "border-navy-900/12 text-charcoal-600 hover:border-navy-900/25"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </Field>

                <Field label="Reason for Visit" htmlFor="reason">
                  <textarea
                    id="reason"
                    value={form.reason}
                    onChange={(e) => update("reason", e.target.value)}
                    rows={3}
                    className={inputClass(false) + " resize-none"}
                    placeholder="Briefly describe your symptoms or reason for visit"
                  />
                </Field>

                <Button type="submit" size="lg" className="w-full justify-center" icon={<CalendarCheck size={18} />} iconPosition="left">
                  Confirm Appointment
                </Button>

                <p className="flex items-center justify-center gap-1.5 text-center text-xs text-charcoal-600">
                  <UserRound size={13} /> Prefer to talk? Call us at
                  <a href="tel:+919876543210" className="font-semibold text-teal-600">
                    +91 98765 43210
                  </a>
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </Container>
      <p className="mx-auto mt-4 flex max-w-3xl items-center justify-center gap-1.5 px-6 text-center text-xs text-charcoal-600/70">
        <MessagesSquare size={13} className="shrink-0" /> Demo booking form — no real appointment is scheduled or
        transmitted.
      </p>
    </section>
  );
}

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold text-navy-900/70">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-500"
            role="alert"
          >
            <Stethoscope size={11} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-xl border bg-offwhite/60 px-4 py-2.5 text-sm text-navy-900 outline-none transition-colors placeholder:text-charcoal-600/40 focus:border-teal-500 focus:bg-white ${
    hasError ? "border-rose-400" : "border-navy-900/12"
  }`;
}
