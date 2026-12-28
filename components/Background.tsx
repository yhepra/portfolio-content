"use client";

import { useEffect, useRef } from "react";
import { useActiveSection } from "./ActiveSectionContext";

export default function Background() {
  const blobRef = useRef<HTMLDivElement>(null);
  const { activeSection } = useActiveSection();

  const getSectionColors = () => {
    switch (activeSection) {
      case "home":
        return {
          cursor: "bg-purple-900/30 dark:bg-purple-500/20",
          blob1: "bg-blue-900/20 dark:bg-blue-500/10",
          blob2: "bg-emerald-900/20 dark:bg-emerald-500/10",
        };
      case "my-story":
        return {
          cursor: "bg-blue-900/30 dark:bg-blue-500/20",
          blob1: "bg-purple-900/20 dark:bg-purple-500/10",
          blob2: "bg-indigo-900/20 dark:bg-indigo-500/10",
        };
      case "tech-stack":
        return {
          cursor: "bg-emerald-900/30 dark:bg-emerald-500/20",
          blob1: "bg-teal-900/20 dark:bg-teal-500/10",
          blob2: "bg-cyan-900/20 dark:bg-cyan-500/10",
        };
      case "projects":
        return {
          cursor: "bg-indigo-900/30 dark:bg-indigo-500/20",
          blob1: "bg-cyan-900/20 dark:bg-cyan-500/10",
          blob2: "bg-purple-900/20 dark:bg-purple-500/10",
        };
      case "contact":
        return {
          cursor: "bg-orange-900/30 dark:bg-orange-500/20",
          blob1: "bg-pink-900/20 dark:bg-pink-500/10",
          blob2: "bg-rose-900/20 dark:bg-rose-500/10",
        };
      default:
        return {
          cursor: "bg-purple-900/30 dark:bg-purple-500/20",
          blob1: "bg-blue-900/20 dark:bg-blue-500/10",
          blob2: "bg-emerald-900/20 dark:bg-emerald-500/10",
        };
    }
  };

  const colors = getSectionColors();

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const { clientX, clientY } = e;
      if (blobRef.current) {
        blobRef.current.animate(
          {
            left: `${clientX}px`,
            top: `${clientY}px`,
          },
          { duration: 3000, fill: "forwards" }
        );
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-white dark:bg-black transition-colors duration-500">
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" 
      />
      
      {/* Animated Blob following cursor */}
      <div
        ref={blobRef}
        className={`absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[100px] opacity-50 pointer-events-none transition-transform duration-75 transition-colors duration-1000 ${colors.cursor}`}
      />

      {/* Static Ambient Blobs */}
      <div className={`absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] transition-colors duration-1000 ${colors.blob1}`} />
      <div className={`absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] transition-colors duration-1000 ${colors.blob2}`} />
    </div>
  );
}
