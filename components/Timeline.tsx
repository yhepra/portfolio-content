"use client";

import { useLanguage } from "@/components/LanguageContext";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

const timelineData: Record<"en" | "id", TimelineItem[]> = {
  en: [
    {
      year: "Before 2020",
      title: "Psychology Background",
      description:
        "Studied Psychology, developing analytical thinking and structured problem-solving skills. Started learning programming out of curiosity.",
    },
    {
      year: "2020 - 2023",
      title: "Learning by Teaching",
      description:
        "Actively taught programming in non-formal training settings, covering algorithms, C/C#, databases, and ASP.NET Core MVC. Served as Head of Academic Division, honing leadership and communication skills.",
    },
    {
      year: "July 2023 - January 2026",
      title: ".NET Developer",
      description:
        "Started my professional career at PT Sakura System Solutions, building Payroll, Attendance, and Reporting modules for enterprise HRIS/HRSS applications.",
    },
    {
      year: "November 2025 - January 2026",
      title: "Project Coordinator",
      description:
        "Coordinated the development of the HaiSawit mobile application at TechnoMonsta, connecting the client with backend, frontend, mobile, QA, and UI/UX teams.",
    },
    {
      year: "March 2026 - Present",
      title: "Software Engineer",
      description:
        "Developing risk management modules for banking clients on NawaData's OneRisk platform as an independent contractor, using VB.NET, SQL Server, and SSRS.",
    },
  ],
  id: [
    {
      year: "Sebelum 2020",
      title: "Latar Belakang Psikologi",
      description:
        "Belajar Psikologi, mengembangkan pemikiran analitis dan keterampilan pemecahan masalah yang terstruktur. Mulai belajar pemrograman karena rasa ingin tahu.",
    },
    {
      year: "2020 - 2023",
      title: "Belajar dengan Mengajar",
      description:
        "Aktif mengajar pemrograman dalam pelatihan non-formal, mencakup algoritma, C/C#, basis data, dan ASP.NET Core MVC. Menjabat sebagai Kepala Divisi Akademik, mengasah keterampilan kepemimpinan dan komunikasi.",
    },
    {
      year: "Juli 2023 - Januari 2026",
      title: ".NET Developer",
      description:
        "Memulai karir profesional di PT Sakura System Solutions, mengembangkan modul Penggajian, Absensi, dan Pelaporan untuk aplikasi HRIS/HRSS perusahaan.",
    },
    {
      year: "November 2025 - Januari 2026",
      title: "Project Coordinator",
      description:
        "Mengoordinasikan pengembangan aplikasi mobile HaiSawit di TechnoMonsta, menghubungkan klien dengan tim backend, frontend, mobile, QA, dan UI/UX.",
    },
    {
      year: "Maret 2026 - Saat Ini",
      title: "Software Engineer",
      description:
        "Mengembangkan modul manajemen risiko untuk klien perbankan di platform OneRisk milik NawaData sebagai kontraktor independen, menggunakan VB.NET, SQL Server, dan SSRS.",
    },
  ],
};

export default function Timeline() {
  const { language } = useLanguage();
  // Most recent first.
  const items = [...timelineData[language]].reverse();

  return (
    <ol className="my-14">
      {items.map((item) => (
        <li
          key={item.year}
          className="grid gap-x-8 gap-y-1 border-t border-line py-6 sm:grid-cols-[2fr_5fr]"
        >
          <p className="text-ink-soft">{item.year}</p>
          <div>
            <h3 className="text-xl font-bold leading-snug">{item.title}</h3>
            <p className="mt-2 max-w-[62ch]">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
