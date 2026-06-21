import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Home,
  Syringe,
  CalendarDays,
  FileHeart,
  UtensilsCrossed,
  Bell,
  ChevronRight,
  Plus,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Activity,
  Weight,
  Thermometer,
  Droplets,
  Shield,
  Heart,
  Pill,
  Stethoscope,
  TrendingUp,
  Sun,
  Sunset,
  Moon,
  Coffee,
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────
type Tab = "dashboard" | "vaccinations" | "appointments" | "health" | "food";

// ── 3D Tilt Hook ──────────────────────────────────────────────────────────
function use3DTilt(intensity = 14) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el) return;
      const { left, top, width, height } = el.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${-y * intensity}deg) rotateY(${x * intensity}deg) translateZ(12px)`;
      el.style.transition = "transform 0.05s ease";
    },
    [intensity]
  );

  const onLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    el.style.transition = "transform 0.45s cubic-bezier(0.23,1,0.32,1)";
  }, []);

  return { ref, onMove, onLeave };
}

// ── Data ───────────────────────────────────────────────────────────────────
const pet = {
  name: "Mochi",
  breed: "Shiba Inu",
  age: "2 years",
  weight: "9.4 kg",
  temp: "38.5 °C",
  nextVet: "Jul 14",
  photo:
    "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=120&h=120&fit=crop&auto=format",
};

const vaccinations = [
  {
    id: 1,
    name: "Rabies",
    date: "2024-01-15",
    nextDue: "2025-01-15",
    status: "up-to-date",
    doctor: "Dr. Chen",
    note: "Annual booster",
  },
  {
    id: 2,
    name: "DHPP (Distemper)",
    date: "2024-03-10",
    nextDue: "2025-03-10",
    status: "up-to-date",
    doctor: "Dr. Chen",
    note: "Core vaccine",
  },
  {
    id: 3,
    name: "Bordetella",
    date: "2024-01-15",
    nextDue: "2024-07-15",
    status: "due-soon",
    doctor: "Dr. Patel",
    note: "6-month booster",
  },
  {
    id: 4,
    name: "Leptospirosis",
    date: "2023-11-20",
    nextDue: "2024-06-20",
    status: "overdue",
    doctor: "Dr. Chen",
    note: "Annual",
  },
  {
    id: 5,
    name: "Canine Influenza",
    date: "2024-04-02",
    nextDue: "2025-04-02",
    status: "up-to-date",
    doctor: "Dr. Patel",
    note: "Annual",
  },
];

const appointments = [
  {
    id: 1,
    title: "Annual Wellness Exam",
    date: "2024-07-14",
    time: "10:30 AM",
    doctor: "Dr. Chen",
    clinic: "Sunrise Animal Clinic",
    type: "wellness",
    confirmed: true,
  },
  {
    id: 2,
    title: "Bordetella Booster",
    date: "2024-07-22",
    time: "2:00 PM",
    doctor: "Dr. Patel",
    clinic: "PetCare West",
    type: "vaccination",
    confirmed: false,
  },
  {
    id: 3,
    title: "Dental Cleaning",
    date: "2024-08-05",
    time: "9:00 AM",
    doctor: "Dr. Lee",
    clinic: "Sunrise Animal Clinic",
    type: "procedure",
    confirmed: true,
  },
  {
    id: 4,
    title: "Leptospirosis Vaccination",
    date: "2024-08-18",
    time: "11:00 AM",
    doctor: "Dr. Chen",
    clinic: "Sunrise Animal Clinic",
    type: "vaccination",
    confirmed: false,
  },
];

const healthRecords = [
  {
    id: 1,
    date: "2024-03-10",
    type: "Visit",
    title: "Spring Check-up",
    doctor: "Dr. Chen",
    notes: "Overall excellent health. Weight stable. Coat condition great.",
    weight: "9.2 kg",
    temp: "38.4 °C",
  },
  {
    id: 2,
    date: "2024-01-15",
    type: "Vaccination",
    title: "Annual Vaccines",
    doctor: "Dr. Chen",
    notes: "Rabies + DHPP administered. No adverse reactions.",
    weight: "9.0 kg",
    temp: "38.3 °C",
  },
  {
    id: 3,
    date: "2023-11-20",
    type: "Visit",
    title: "Ear Infection Follow-up",
    doctor: "Dr. Patel",
    notes: "Ear infection cleared after antibiotics. Prescribed ear drops.",
    weight: "8.9 kg",
    temp: "38.6 °C",
  },
  {
    id: 4,
    date: "2023-09-05",
    type: "Procedure",
    title: "Dental Cleaning",
    doctor: "Dr. Lee",
    notes: "Tartar removed. No extractions needed. Gums healthy.",
    weight: "9.1 kg",
    temp: "38.2 °C",
  },
];

const foodSchedule = [
  {
    meal: "Morning",
    time: "7:30 AM",
    icon: Sun,
    food: "Royal Canin Shiba Inu Adult",
    amount: "120g",
    extras: ["Fish oil supplement", "Probiotic powder"],
    color: "#f59e0b",
  },
  {
    meal: "Midday Snack",
    time: "12:00 PM",
    icon: Coffee,
    food: "Freeze-dried treats",
    amount: "30g",
    extras: [],
    color: "#8b5cf6",
  },
  {
    meal: "Evening",
    time: "6:00 PM",
    icon: Sunset,
    food: "Royal Canin Shiba Inu Adult",
    amount: "120g",
    extras: ["Joint supplement"],
    color: "#06b6d4",
  },
  {
    meal: "Night",
    time: "9:00 PM",
    icon: Moon,
    food: "Dental chew",
    amount: "1 piece",
    extras: [],
    color: "#10b981",
  },
];

// ── Status Badge ──────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; color: string; bg: string }> = {
    "up-to-date": {
      label: "Up to date",
      color: "#10b981",
      bg: "rgba(16,185,129,0.12)",
    },
    "due-soon": {
      label: "Due soon",
      color: "#f59e0b",
      bg: "rgba(245,158,11,0.12)",
    },
    overdue: {
      label: "Overdue",
      color: "#ef4444",
      bg: "rgba(239,68,68,0.12)",
    },
  };
  const s = map[status] || map["up-to-date"];
  return (
    <span
      className="text-xs font-mono px-2 py-0.5 rounded-full"
      style={{ color: s.color, background: s.bg, fontFamily: "JetBrains Mono" }}
    >
      {s.label}
    </span>
  );
}

// ── 3D Card Wrapper ───────────────────────────────────────────────────────
function Card3D({
  children,
  className = "",
  intensity,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const { ref, onMove, onLeave } = use3DTilt(intensity);
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`rounded-2xl border will-change-transform ${className}`}
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(139,92,246,0.04) 100%)",
        borderColor: "rgba(139,92,246,0.2)",
        backdropFilter: "blur(16px)",
        boxShadow:
          "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </div>
  );
}

// ── Dashboard View ────────────────────────────────────────────────────────
function Dashboard({ setTab }: { setTab: (t: Tab) => void }) {
  const statCards = [
    {
      label: "Next Vaccine",
      value: "Jul 15",
      sub: "Bordetella",
      icon: Syringe,
      color: "#8b5cf6",
      urgent: true,
    },
    {
      label: "Next Vet Visit",
      value: "Jul 14",
      sub: "Wellness Exam",
      icon: Stethoscope,
      color: "#06b6d4",
      urgent: false,
    },
    {
      label: "Weight",
      value: "9.4 kg",
      sub: "+0.2 this month",
      icon: Weight,
      color: "#10b981",
      urgent: false,
    },
    {
      label: "Temperature",
      value: "38.5°C",
      sub: "Normal range",
      icon: Thermometer,
      color: "#f59e0b",
      urgent: false,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Pet hero card */}
      <Card3D className="p-5" intensity={8}>
        <div className="flex items-center gap-4">
          <div className="relative">
            <div
              className="absolute inset-0 rounded-full blur-xl opacity-60"
              style={{ background: "radial-gradient(#8b5cf6, transparent)" }}
            />
            <img
              src={pet.photo}
              alt="Mochi the Shiba Inu"
              className="relative w-20 h-20 rounded-full object-cover ring-2"
              style={{ ringColor: "rgba(139,92,246,0.6)" }}
            />
            <div
              className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: "#10b981" }}
            >
              <Heart size={10} fill="white" color="white" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2">
              <h2
                className="text-2xl text-foreground"
                style={{ fontFamily: "Fraunces, serif", fontWeight: 600 }}
              >
                {pet.name}
              </h2>
              <span className="text-sm" style={{ color: "#8b7ec8" }}>
                {pet.age}
              </span>
            </div>
            <p className="text-sm" style={{ color: "#8b7ec8" }}>
              {pet.breed}
            </p>
            <div className="flex gap-3 mt-2">
              {[
                { label: pet.weight, icon: Weight },
                { label: pet.temp, icon: Thermometer },
              ].map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="flex items-center gap-1 text-xs px-2 py-1 rounded-lg"
                  style={{
                    background: "rgba(139,92,246,0.12)",
                    color: "#c4b8ff",
                    fontFamily: "JetBrains Mono",
                  }}
                >
                  <Icon size={10} />
                  {label}
                </span>
              ))}
            </div>
          </div>
          <div
            className="text-right"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            <p className="text-xs" style={{ color: "#8b7ec8" }}>
              Health score
            </p>
            <p
              className="text-3xl font-bold"
              style={{
                fontFamily: "Fraunces, serif",
                background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              94
            </p>
            <p className="text-xs" style={{ color: "#10b981" }}>
              Excellent
            </p>
          </div>
        </div>
      </Card3D>

      {/* Alert banner */}
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm"
        style={{
          background: "rgba(245,158,11,0.1)",
          border: "1px solid rgba(245,158,11,0.25)",
        }}
      >
        <AlertTriangle size={16} color="#f59e0b" />
        <span style={{ color: "#f59e0b", fontFamily: "Plus Jakarta Sans" }}>
          <strong>Leptospirosis vaccine is overdue</strong> — schedule as soon
          as possible
        </span>
        <button
          onClick={() => setTab("vaccinations")}
          className="ml-auto flex items-center gap-1 text-xs px-3 py-1 rounded-lg"
          style={{ background: "rgba(245,158,11,0.2)", color: "#f59e0b" }}
        >
          View <ChevronRight size={12} />
        </button>
      </div>

      {/* Stat grid */}
      <div className="grid grid-cols-2 gap-3">
        {statCards.map((c, i) => {
          const Icon = c.icon;
          return (
            <Card3D key={i} className="p-4 cursor-default" intensity={12}>
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                style={{ background: `${c.color}22` }}
              >
                <Icon size={18} color={c.color} />
              </div>
              <p
                className="text-xs mb-1"
                style={{ color: "#8b7ec8", fontFamily: "Plus Jakarta Sans" }}
              >
                {c.label}
              </p>
              <p
                className="text-xl font-semibold text-foreground"
                style={{ fontFamily: "Fraunces, serif" }}
              >
                {c.value}
              </p>
              <p
                className="text-xs mt-0.5"
                style={{
                  color: c.urgent ? "#f59e0b" : "#8b7ec8",
                  fontFamily: "JetBrains Mono",
                }}
              >
                {c.sub}
              </p>
            </Card3D>
          );
        })}
      </div>

      {/* Today's food */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3
            className="text-sm font-semibold"
            style={{ color: "#8b7ec8", fontFamily: "Plus Jakarta Sans" }}
          >
            TODAY'S MEALS
          </h3>
          <button
            onClick={() => setTab("food")}
            className="text-xs flex items-center gap-1"
            style={{ color: "#8b5cf6" }}
          >
            Full schedule <ChevronRight size={12} />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {foodSchedule.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.meal}
                className="flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl"
                style={{
                  background: `${f.color}14`,
                  border: `1px solid ${f.color}28`,
                  minWidth: "140px",
                }}
              >
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${f.color}22` }}
                >
                  <Icon size={14} color={f.color} />
                </div>
                <div className="min-w-0">
                  <p
                    className="text-xs font-medium truncate"
                    style={{ color: f.color, fontFamily: "Plus Jakarta Sans" }}
                  >
                    {f.meal}
                  </p>
                  <p
                    className="text-xs truncate"
                    style={{
                      color: "rgba(240,238,255,0.5)",
                      fontFamily: "JetBrains Mono",
                    }}
                  >
                    {f.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h3
          className="text-sm font-semibold mb-3"
          style={{ color: "#8b7ec8", fontFamily: "Plus Jakarta Sans" }}
        >
          QUICK ACTIONS
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {[
            {
              label: "Log Weight",
              icon: Activity,
              color: "#8b5cf6",
              tab: "health" as Tab,
            },
            {
              label: "Add Appt.",
              icon: CalendarDays,
              color: "#06b6d4",
              tab: "appointments" as Tab,
            },
            {
              label: "Record",
              icon: FileHeart,
              color: "#10b981",
              tab: "health" as Tab,
            },
          ].map((a) => {
            const Icon = a.icon;
            return (
              <button
                key={a.label}
                onClick={() => setTab(a.tab)}
                className="flex flex-col items-center gap-2 py-3 rounded-xl transition-all hover:scale-105 active:scale-95"
                style={{
                  background: `${a.color}12`,
                  border: `1px solid ${a.color}22`,
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${a.color}22` }}
                >
                  <Icon size={16} color={a.color} />
                </div>
                <span
                  className="text-xs"
                  style={{ color: "#c4b8ff", fontFamily: "Plus Jakarta Sans" }}
                >
                  {a.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Vaccinations View ─────────────────────────────────────────────────────
function Vaccinations() {
  const counts = {
    total: vaccinations.length,
    upToDate: vaccinations.filter((v) => v.status === "up-to-date").length,
    dueSoon: vaccinations.filter((v) => v.status === "due-soon").length,
    overdue: vaccinations.filter((v) => v.status === "overdue").length,
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2
            className="text-2xl text-foreground"
            style={{ fontFamily: "Fraunces, serif", fontWeight: 600 }}
          >
            Vaccinations
          </h2>
          <p className="text-sm" style={{ color: "#8b7ec8" }}>
            {pet.name}'s immunization record
          </p>
        </div>
        <button
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform hover:scale-110"
          style={{ background: "rgba(139,92,246,0.2)" }}
        >
          <Plus size={18} color="#8b5cf6" />
        </button>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Up to date", count: counts.upToDate, color: "#10b981" },
          { label: "Due soon", count: counts.dueSoon, color: "#f59e0b" },
          { label: "Overdue", count: counts.overdue, color: "#ef4444" },
        ].map((s) => (
          <Card3D key={s.label} className="p-3 text-center" intensity={10}>
            <p
              className="text-2xl font-bold"
              style={{
                fontFamily: "Fraunces, serif",
                color: s.color,
              }}
            >
              {s.count}
            </p>
            <p
              className="text-xs mt-0.5"
              style={{ color: "#8b7ec8", fontFamily: "Plus Jakarta Sans" }}
            >
              {s.label}
            </p>
          </Card3D>
        ))}
      </div>

      {/* Vaccine cards */}
      <div className="space-y-3">
        {vaccinations.map((v, i) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Card3D className="p-4" intensity={8}>
              <div className="flex items-start gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background:
                      v.status === "overdue"
                        ? "rgba(239,68,68,0.15)"
                        : v.status === "due-soon"
                          ? "rgba(245,158,11,0.15)"
                          : "rgba(16,185,129,0.15)",
                  }}
                >
                  <Syringe
                    size={18}
                    color={
                      v.status === "overdue"
                        ? "#ef4444"
                        : v.status === "due-soon"
                          ? "#f59e0b"
                          : "#10b981"
                    }
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4
                      className="font-semibold text-foreground"
                      style={{ fontFamily: "Plus Jakarta Sans" }}
                    >
                      {v.name}
                    </h4>
                    <StatusBadge status={v.status} />
                  </div>
                  <p
                    className="text-xs mt-1"
                    style={{ color: "#8b7ec8", fontFamily: "Plus Jakarta Sans" }}
                  >
                    {v.note} · {v.doctor}
                  </p>
                  <div className="flex gap-4 mt-2">
                    <div>
                      <p
                        className="text-xs"
                        style={{ color: "#8b7ec8", fontFamily: "JetBrains Mono" }}
                      >
                        Last given
                      </p>
                      <p
                        className="text-sm text-foreground"
                        style={{ fontFamily: "JetBrains Mono" }}
                      >
                        {v.date}
                      </p>
                    </div>
                    <div>
                      <p
                        className="text-xs"
                        style={{ color: "#8b7ec8", fontFamily: "JetBrains Mono" }}
                      >
                        Next due
                      </p>
                      <p
                        className="text-sm"
                        style={{
                          fontFamily: "JetBrains Mono",
                          color:
                            v.status === "overdue"
                              ? "#ef4444"
                              : v.status === "due-soon"
                                ? "#f59e0b"
                                : "#f0eeff",
                        }}
                      >
                        {v.nextDue}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card3D>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ── Appointments View ─────────────────────────────────────────────────────
function Appointments() {
  const typeColors: Record<string, string> = {
    wellness: "#8b5cf6",
    vaccination: "#10b981",
    procedure: "#06b6d4",
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2
            className="text-2xl text-foreground"
            style={{ fontFamily: "Fraunces, serif", fontWeight: 600 }}
          >
            Appointments
          </h2>
          <p className="text-sm" style={{ color: "#8b7ec8" }}>
            Upcoming vet visits
          </p>
        </div>
        <button
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform hover:scale-110"
          style={{ background: "rgba(139,92,246,0.2)" }}
        >
          <Plus size={18} color="#8b5cf6" />
        </button>
      </div>

      <div className="space-y-3">
        {appointments.map((a, i) => {
          const color = typeColors[a.type] || "#8b5cf6";
          return (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <Card3D className="p-4" intensity={9}>
                <div className="flex gap-3">
                  {/* Date pill */}
                  <div
                    className="flex-shrink-0 w-12 rounded-xl flex flex-col items-center justify-center py-2"
                    style={{ background: `${color}18` }}
                  >
                    <span
                      className="text-xs font-mono uppercase"
                      style={{ color, fontFamily: "JetBrains Mono" }}
                    >
                      {new Date(a.date + "T00:00:00")
                        .toLocaleString("en-US", { month: "short" })
                        .toUpperCase()}
                    </span>
                    <span
                      className="text-xl font-bold leading-none"
                      style={{
                        fontFamily: "Fraunces, serif",
                        color: "#f0eeff",
                      }}
                    >
                      {new Date(a.date + "T00:00:00").getDate()}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4
                        className="font-semibold text-foreground leading-snug"
                        style={{ fontFamily: "Plus Jakarta Sans" }}
                      >
                        {a.title}
                      </h4>
                      {a.confirmed ? (
                        <span
                          className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full flex-shrink-0"
                          style={{
                            background: "rgba(16,185,129,0.12)",
                            color: "#10b981",
                          }}
                        >
                          <CheckCircle2 size={10} />
                          Confirmed
                        </span>
                      ) : (
                        <span
                          className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full flex-shrink-0"
                          style={{
                            background: "rgba(245,158,11,0.12)",
                            color: "#f59e0b",
                          }}
                        >
                          <Clock size={10} />
                          Pending
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-1.5">
                      <p
                        className="text-xs"
                        style={{ color: "#8b7ec8", fontFamily: "Plus Jakarta Sans" }}
                      >
                        {a.doctor}
                      </p>
                      <span style={{ color: "rgba(139,126,200,0.4)" }}>·</span>
                      <p
                        className="text-xs"
                        style={{ color: "#8b7ec8", fontFamily: "Plus Jakarta Sans" }}
                      >
                        {a.clinic}
                      </p>
                    </div>
                    <p
                      className="text-xs mt-1"
                      style={{ color, fontFamily: "JetBrains Mono" }}
                    >
                      {a.time}
                    </p>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ── Health Records View ───────────────────────────────────────────────────
function HealthRecords() {
  const typeIcon: Record<string, React.ElementType> = {
    Visit: Stethoscope,
    Vaccination: Syringe,
    Procedure: Pill,
  };
  const typeColor: Record<string, string> = {
    Visit: "#8b5cf6",
    Vaccination: "#10b981",
    Procedure: "#06b6d4",
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2
            className="text-2xl text-foreground"
            style={{ fontFamily: "Fraunces, serif", fontWeight: 600 }}
          >
            Health Records
          </h2>
          <p className="text-sm" style={{ color: "#8b7ec8" }}>
            {pet.name}'s medical history
          </p>
        </div>
        <button
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform hover:scale-110"
          style={{ background: "rgba(139,92,246,0.2)" }}
        >
          <Plus size={18} color="#8b5cf6" />
        </button>
      </div>

      {/* Health trend strip */}
      <Card3D className="p-4" intensity={7}>
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp size={15} color="#8b5cf6" />
          <span
            className="text-sm font-semibold"
            style={{ color: "#c4b8ff", fontFamily: "Plus Jakarta Sans" }}
          >
            Weight trend (kg)
          </span>
        </div>
        <div className="flex items-end gap-2 h-14">
          {[8.9, 9.0, 9.1, 9.2, 9.4].map((w, i) => (
            <div key={i} className="flex flex-col items-center gap-1 flex-1">
              <div
                className="w-full rounded-t-md transition-all"
                style={{
                  height: `${((w - 8.7) / 0.9) * 48 + 8}px`,
                  background: `linear-gradient(to top, #8b5cf6, #06b6d4)`,
                  opacity: 0.6 + i * 0.1,
                }}
              />
              <span
                className="text-xs"
                style={{
                  color: "#8b7ec8",
                  fontFamily: "JetBrains Mono",
                  fontSize: "9px",
                }}
              >
                {w}
              </span>
            </div>
          ))}
        </div>
      </Card3D>

      {/* Records timeline */}
      <div className="relative">
        <div
          className="absolute left-5 top-0 bottom-0 w-px"
          style={{ background: "rgba(139,92,246,0.2)" }}
        />
        <div className="space-y-4">
          {healthRecords.map((r, i) => {
            const Icon = typeIcon[r.type] || FileHeart;
            const color = typeColor[r.type] || "#8b5cf6";
            return (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="flex gap-4"
              >
                <div
                  className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${color}22`,
                    border: `2px solid ${color}44`,
                  }}
                >
                  <Icon size={16} color={color} />
                </div>
                <Card3D className="flex-1 p-4" intensity={7}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4
                        className="font-semibold text-foreground"
                        style={{ fontFamily: "Plus Jakarta Sans" }}
                      >
                        {r.title}
                      </h4>
                      <p
                        className="text-xs mt-0.5"
                        style={{ color: "#8b7ec8", fontFamily: "Plus Jakarta Sans" }}
                      >
                        {r.doctor}
                      </p>
                    </div>
                    <span
                      className="text-xs"
                      style={{
                        color: "#8b7ec8",
                        fontFamily: "JetBrains Mono",
                        flexShrink: 0,
                      }}
                    >
                      {r.date}
                    </span>
                  </div>
                  <p
                    className="text-sm mt-2 leading-relaxed"
                    style={{ color: "#c4b8ff", fontFamily: "Plus Jakarta Sans" }}
                  >
                    {r.notes}
                  </p>
                  <div className="flex gap-3 mt-2">
                    {[
                      { icon: Weight, label: r.weight },
                      { icon: Thermometer, label: r.temp },
                    ].map(({ icon: I, label }) => (
                      <span
                        key={label}
                        className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-lg"
                        style={{
                          background: "rgba(139,92,246,0.1)",
                          color: "#c4b8ff",
                          fontFamily: "JetBrains Mono",
                        }}
                      >
                        <I size={10} />
                        {label}
                      </span>
                    ))}
                  </div>
                </Card3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Food Schedule View ────────────────────────────────────────────────────
function FoodSchedule() {
  const totalKcal = 420;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2
            className="text-2xl text-foreground"
            style={{ fontFamily: "Fraunces, serif", fontWeight: 600 }}
          >
            Food Schedule
          </h2>
          <p className="text-sm" style={{ color: "#8b7ec8" }}>
            Daily nutrition plan
          </p>
        </div>
        <button
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform hover:scale-110"
          style={{ background: "rgba(139,92,246,0.2)" }}
        >
          <Plus size={18} color="#8b5cf6" />
        </button>
      </div>

      {/* Calories card */}
      <Card3D className="p-4" intensity={8}>
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-sm font-semibold"
            style={{ color: "#c4b8ff", fontFamily: "Plus Jakarta Sans" }}
          >
            Daily Calories
          </span>
          <span
            className="text-sm"
            style={{ color: "#f59e0b", fontFamily: "JetBrains Mono" }}
          >
            {totalKcal} kcal
          </span>
        </div>
        <div
          className="w-full h-2 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.08)" }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: "78%",
              background: "linear-gradient(90deg, #8b5cf6, #f59e0b)",
            }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span
            className="text-xs"
            style={{ color: "#8b7ec8", fontFamily: "JetBrains Mono" }}
          >
            0
          </span>
          <span
            className="text-xs"
            style={{ color: "#8b7ec8", fontFamily: "JetBrains Mono" }}
          >
            Goal: 540
          </span>
        </div>
      </Card3D>

      {/* Meal cards */}
      <div className="space-y-3">
        {foodSchedule.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div
              key={f.meal}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card3D className="p-4" intensity={10}>
                <div className="flex items-start gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${f.color}22` }}
                  >
                    <Icon size={20} color={f.color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4
                        className="font-semibold text-foreground"
                        style={{ fontFamily: "Plus Jakarta Sans" }}
                      >
                        {f.meal}
                      </h4>
                      <span
                        className="text-xs"
                        style={{ color: f.color, fontFamily: "JetBrains Mono" }}
                      >
                        {f.time}
                      </span>
                    </div>
                    <p
                      className="text-sm mt-0.5"
                      style={{ color: "#c4b8ff", fontFamily: "Plus Jakarta Sans" }}
                    >
                      {f.food}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      <span
                        className="text-xs px-2 py-0.5 rounded-lg"
                        style={{
                          background: `${f.color}18`,
                          color: f.color,
                          fontFamily: "JetBrains Mono",
                        }}
                      >
                        {f.amount}
                      </span>
                      {f.extras.map((e) => (
                        <span
                          key={e}
                          className="text-xs px-2 py-0.5 rounded-lg"
                          style={{
                            background: "rgba(255,255,255,0.05)",
                            color: "#8b7ec8",
                            fontFamily: "Plus Jakarta Sans",
                          }}
                        >
                          + {e}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          );
        })}
      </div>

      {/* Water reminder */}
      <Card3D className="p-4" intensity={8}>
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(6,182,212,0.15)" }}
          >
            <Droplets size={20} color="#06b6d4" />
          </div>
          <div className="flex-1">
            <h4
              className="font-semibold text-foreground"
              style={{ fontFamily: "Plus Jakarta Sans" }}
            >
              Water Intake
            </h4>
            <p
              className="text-xs"
              style={{ color: "#8b7ec8", fontFamily: "Plus Jakarta Sans" }}
            >
              Target: 600ml / day
            </p>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="w-4 h-6 rounded"
                style={{
                  background:
                    i < 4
                      ? "linear-gradient(to top, #06b6d4, #0891b2)"
                      : "rgba(6,182,212,0.15)",
                }}
              />
            ))}
          </div>
        </div>
      </Card3D>
    </div>
  );
}

// ── Navigation ─────────────────────────────────────────────────────────────
const navItems: { id: Tab; icon: React.ElementType; label: string }[] = [
  { id: "dashboard", icon: Home, label: "Home" },
  { id: "vaccinations", icon: Syringe, label: "Vaccines" },
  { id: "appointments", icon: CalendarDays, label: "Visits" },
  { id: "health", icon: FileHeart, label: "Health" },
  { id: "food", icon: UtensilsCrossed, label: "Food" },
];

// ── App Root ───────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState<Tab>("dashboard");

  const views: Record<Tab, React.ReactNode> = {
    dashboard: <Dashboard setTab={setTab} />,
    vaccinations: <Vaccinations />,
    appointments: <Appointments />,
    health: <HealthRecords />,
    food: <FoodSchedule />,
  };

  return (
    <div
      className="size-full flex flex-col overflow-hidden"
      style={{
        background: "#07051a",
        fontFamily: "Plus Jakarta Sans, sans-serif",
      }}
    >
      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{ zIndex: 0 }}
      >
        <div
          className="absolute rounded-full blur-3xl"
          style={{
            width: 500,
            height: 500,
            top: -180,
            left: -120,
            background: "radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full blur-3xl"
          style={{
            width: 400,
            height: 400,
            bottom: -100,
            right: -80,
            background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Header */}
      <header
        className="relative z-10 flex items-center justify-between px-5 pt-6 pb-3 flex-shrink-0"
        style={{ borderBottom: "1px solid rgba(139,92,246,0.1)" }}
      >
        <div>
          <p
            className="text-xs uppercase tracking-widest"
            style={{
              color: "#8b7ec8",
              fontFamily: "JetBrains Mono",
              letterSpacing: "0.15em",
            }}
          >
            PawCare
          </p>
          <h1
            className="text-lg leading-tight text-foreground"
            style={{ fontFamily: "Fraunces, serif", fontWeight: 600 }}
          >
            {navItems.find((n) => n.id === tab)?.label ?? "Dashboard"}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="relative w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(139,92,246,0.15)" }}
          >
            <Bell size={17} color="#8b5cf6" />
            <span
              className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
              style={{ background: "#ef4444" }}
            />
          </button>
          <img
            src={pet.photo}
            alt="Mochi"
            className="w-9 h-9 rounded-full object-cover ring-1"
            style={{ ringColor: "rgba(139,92,246,0.4)" }}
          />
        </div>
      </header>

      {/* Content */}
      <main
        className="relative z-10 flex-1 overflow-y-auto px-5 py-5"
        style={{ scrollbarWidth: "none" }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {views[tab]}
          </motion.div>
        </AnimatePresence>
        <div className="h-6" />
      </main>

      {/* Bottom nav */}
      <nav
        className="relative z-10 flex-shrink-0 px-4 pb-5 pt-3"
        style={{
          background:
            "linear-gradient(to top, rgba(7,5,26,0.98) 60%, transparent)",
          borderTop: "1px solid rgba(139,92,246,0.12)",
        }}
      >
        <div
          className="flex items-center justify-around rounded-2xl px-2 py-1"
          style={{
            background: "rgba(19,15,46,0.9)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(139,92,246,0.15)",
          }}
        >
          {navItems.map(({ id, icon: Icon, label }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                onClick={() => setTab(id)}
                className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all"
                style={{
                  background: active ? "rgba(139,92,246,0.18)" : "transparent",
                  flex: 1,
                }}
              >
                <Icon
                  size={20}
                  color={active ? "#8b5cf6" : "#8b7ec8"}
                  strokeWidth={active ? 2.5 : 1.8}
                />
                <span
                  className="text-xs transition-colors"
                  style={{
                    color: active ? "#c4b8ff" : "#8b7ec8",
                    fontFamily: "Plus Jakarta Sans",
                    fontWeight: active ? 600 : 400,
                    fontSize: "10px",
                  }}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
