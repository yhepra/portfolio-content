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
      year: "July 2023",
      title: "Professional Career Started",
      description:
        "Joined PT Sakura System Solutions as a .NET Developer. Started working on enterprise HRIS/HRSS applications.",
    },
    {
      year: "Present",
      title: "Enterprise .NET Developer",
      description:
        "Specializing in HRIS/Payroll systems, handling complex modules like Payroll, Attendance, and Reporting in multi-company environments.",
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
      year: "Juli 2023",
      title: "Awal Karir Profesional",
      description:
        "Bergabung dengan PT Sakura System Solutions sebagai .NET Developer. Mulai bekerja pada aplikasi HRIS/HRSS perusahaan.",
    },
    {
      year: "Saat Ini",
      title: "Enterprise .NET Developer",
      description:
        "Spesialisasi dalam sistem HRIS/Penggajian, menangani modul kompleks seperti Penggajian, Absensi, dan Pelaporan di lingkungan multi-perusahaan.",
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
