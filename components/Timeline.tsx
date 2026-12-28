"use client";

import { motion } from "framer-motion";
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
  const items = timelineData[language];

  return (
    <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3 md:ml-6 space-y-12 my-10">
      {items.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
          className="relative pl-8 md:pl-12"
        >
          {/* Dot */}
          <span className="absolute top-1 left-[-5px] w-3 h-3 bg-black dark:bg-white rounded-full ring-4 ring-white dark:ring-black" />

          {/* Year */}
          <span className="text-sm font-mono text-gray-500 dark:text-gray-400 mb-1 block">
            {item.year}
          </span>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {item.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-300">
            {item.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
