"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";

const BASIC_SALARY = 8_000_000;
const WORKING_DAYS = 20;
const MAX_OVERTIME = 4;

// Indonesian overtime rule on a working day: the hourly rate is 1/173 of the
// monthly wage, paid 1.5x for the first hour and 2x for each hour after it.
function overtimePay(hours: number) {
  if (hours === 0) return 0;
  return (BASIC_SALARY / 173) * (1.5 + 2 * (hours - 1));
}

const copy = {
  en: {
    title: "Try the payroll logic",
    intro: "A small example of the systems I build: attendance and overtime turned into pay.",
    hint: "Tap a day to mark it absent, or change the overtime.",
    day: "Day",
    present: "present",
    absent: "absent",
    overtime: "Overtime in one day",
    less: "Less overtime",
    more: "More overtime",
    hours: "h",
    basic: "Basic salary",
    absence: "Unpaid absence",
    overtimePay: "Overtime pay",
    total: "Take-home pay",
    note: "Not real data. Sample figures, before tax and BPJS.",
  },
  id: {
    title: "Coba logika payroll",
    intro: "Contoh kecil dari sistem yang saya bangun: absensi dan lembur dihitung menjadi gaji.",
    hint: "Ketuk hari untuk menandai absen, atau ubah jam lembur.",
    day: "Hari",
    present: "hadir",
    absent: "absen",
    overtime: "Lembur dalam satu hari",
    less: "Kurangi lembur",
    more: "Tambah lembur",
    hours: "jam",
    basic: "Gaji pokok",
    absence: "Potongan absen",
    overtimePay: "Upah lembur",
    total: "Gaji diterima",
    note: "Bukan data asli. Angka contoh, sebelum pajak dan BPJS.",
  },
};

export default function Payslip() {
  const { language } = useLanguage();
  const c = copy[language];
  const [absent, setAbsent] = useState<number[]>([8]);
  const [overtime, setOvertime] = useState(2);

  const deduction = Math.round((BASIC_SALARY / WORKING_DAYS) * absent.length);
  const extra = Math.round(overtimePay(overtime));
  const rupiah = (n: number) =>
    `Rp ${n.toLocaleString(language === "id" ? "id-ID" : "en-US")}`;

  const toggleDay = (day: number) =>
    setAbsent((days) =>
      days.includes(day) ? days.filter((d) => d !== day) : [...days, day]
    );

  const stepper =
    "grid size-9 place-items-center rounded-full border border-line hover:bg-ground disabled:opacity-40";

  return (
    <div className="relative isolate mx-auto w-full max-w-md">
      <div aria-hidden className="slip-copy absolute inset-0 -z-10 translate-x-3 translate-y-4 rotate-[3.5deg] bg-sheet-canary" />
      <div aria-hidden className="slip-copy absolute inset-0 -z-10 translate-x-1 translate-y-2 rotate-[1.5deg] bg-sheet-pink" />

      <section aria-label={c.title} className="bg-sheet p-5 sm:p-7">
        <h2 className="text-2xl font-bold">{c.title}</h2>
        <p className="mt-2 leading-snug">{c.intro}</p>
        <p className="mt-5 text-sm leading-snug text-ink-soft">{c.hint}</p>

        <div className="mt-2 grid grid-cols-10 gap-1.5">
          {Array.from({ length: WORKING_DAYS }, (_, i) => i + 1).map((day) => {
            const isAbsent = absent.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => toggleDay(day)}
                aria-pressed={isAbsent}
                aria-label={`${c.day} ${day}, ${isAbsent ? c.absent : c.present}`}
                className={`h-9 text-sm font-semibold tabular-nums ${
                  isAbsent
                    ? "bg-sheet-pink text-ink line-through"
                    : "bg-sheet-blue text-ink hover:bg-line"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <span>{c.overtime}</span>
          <div className="flex items-center gap-2">
            <button type="button" className={stepper} aria-label={c.less} disabled={overtime === 0} onClick={() => setOvertime(overtime - 1)}>
              <Minus size={16} />
            </button>
            <span className="min-w-14 text-center font-semibold tabular-nums">
              {overtime} {c.hours}
            </span>
            <button type="button" className={stepper} aria-label={c.more} disabled={overtime === MAX_OVERTIME} onClick={() => setOvertime(overtime + 1)}>
              <Plus size={16} />
            </button>
          </div>
        </div>

        <dl className="mt-5 space-y-1.5 border-t border-line pt-4 tabular-nums">
          {[
            [c.basic, rupiah(BASIC_SALARY)],
            [c.absence, deduction ? `-${rupiah(deduction)}` : rupiah(0)],
            [c.overtimePay, rupiah(extra)],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <dt className="text-ink-soft">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-t-2 border-ink pt-3">
            <dt className="font-semibold">{c.total}</dt>
            <dd aria-live="polite" className="text-2xl font-bold">
              {rupiah(BASIC_SALARY - deduction + extra)}
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-sm text-ink-soft">{c.note}</p>
      </section>
    </div>
  );
}
