import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Twitter,
  Download,
  Moon,
  Sun,
} from "lucide-react";

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      return (
        saved === "dark" ||
        (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)
      );
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const DATA = {
    name: "Marouane Zgourra",
    role: "Frontend Developer",
    tagline:
      "a junior frontend developer passionate about crafting engaging web experiences.",
    avatar: "/assets/Marouane-Zgourra-pfp.png",
    links: [
      {
        icon: Github,
        url: "https://github.com/Marouane-Zgourra",
        label: "GitHub",
      },
      {
        icon: Linkedin,
        url: "https://www.linkedin.com/in/marouane-zgourra",
        label: "LinkedIn",
      },
      { icon: Twitter, url: "https://x.com/ZgourraMarouane", label: "X" },
      { icon: Mail, url: "mailto:zgourra.marouane@gmail.com", label: "Email" },
    ],
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/assets/Marouane-Zgourra-Resume.pdf";
    link.download = "Marouane-Zgourra-Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className={`relative min-h-[100dvh] w-full flex items-center justify-center p-4 sm:p-8 overflow-hidden font-sans transition-all duration-700 selection:bg-blue-200 dark:selection:bg-blue-900 
      ${
        isDark
          ? "bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-black"
          : "bg-gradient-to-br from-blue-300 via-indigo-200 to-purple-300"
      }`}
    >
      {/* 🎭 MOVEMENT BLOBS - Increased opacity for visibility */}
      <div
        className="blob-bg opacity-70 dark:opacity-30 mix-blend-multiply dark:mix-blend-normal"
        style={{ background: "var(--blob-one)", top: "-10%", left: "-10%" }}
      />
      <div
        className="blob-bg opacity-70 dark:opacity-30 mix-blend-multiply dark:mix-blend-normal"
        style={{
          background: "var(--blob-two)",
          bottom: "-10%",
          right: "-10%",
          animationDelay: "-5s",
        }}
      />

      {/* ☀️/🌙 THEME TOGGLE */}
      <button
        onClick={() => setIsDark(!isDark)}
        className="fixed top-6 right-6 z-50 p-4 rounded-2xl glass hover:scale-110 active:scale-95 transition-all cursor-pointer group shadow-xl"
      >
        {isDark ? (
          <Sun
            className="text-yellow-400 group-hover:rotate-45 transition-transform"
            size={22}
          />
        ) : (
          <Moon
            className="text-slate-800 group-hover:-rotate-12 transition-transform"
            size={22}
          />
        )}
      </button>

      {/* 💎 GLASS CARD */}
      <main className="relative z-10 w-full max-w-[440px] p-8 sm:p-14 rounded-[3rem] glass text-center animate-in fade-in zoom-in duration-700 border border-white/60 dark:border-white/10">
        {/* Profile Section */}
        <div className="relative mx-auto w-28 h-28 sm:w-32 sm:h-32 mb-8 group">
          <div className="absolute -inset-2 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full opacity-20 group-hover:opacity-50 blur-md transition-opacity duration-500" />
          <div className="relative w-full h-full rounded-full border-4 border-white/80 dark:border-neutral-800 overflow-hidden shadow-xl">
            <img
              src={DATA.avatar}
              alt={DATA.name}
              className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="space-y-3 mb-10">
          <h1
            className="text-3xl sm:text-4xl font-extrabold tracking-tight transition-colors duration-500"
            style={{ color: isDark ? "#ffffff" : "#0f172a" }}
          >
            {DATA.name}
          </h1>
          <p className="text-[10px] sm:text-xs font-black tracking-[0.3em] uppercase text-blue-600 dark:text-blue-400">
            {DATA.role}
          </p>
          <p
            className="text-sm sm:text-base leading-relaxed max-w-[300px] mx-auto text-center transition-colors duration-500"
            style={{ color: isDark ? "#cbd5e1" : "#475569" }}
          >
            {DATA.tagline}
          </p>
        </div>

        {/* Social Links */}
        <div className="grid grid-cols-4 gap-4 mb-10">
          {DATA.links.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-square flex items-center justify-center rounded-2xl bg-white/20! dark:bg-white/5 border border-white/40 dark:border-white/10! text-slate-600 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-blue-500/40"
            >
              <link.icon size={22} strokeWidth={1.5} />
            </a>
          ))}
        </div>

        {/* Download Button */}
        <button
          onClick={handleDownload}
          className="w-full group flex items-center justify-center gap-3 px-8 py-4 sm:py-5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm tracking-widest uppercase hover:opacity-90 active:scale-[0.98] transition-all shadow-xl shadow-blue-500/10 duration-300 hover:-translate-y-1 hover:shadow-blue-500/50"
        >
          <Download
            size={18}
            className="group-hover:translate-y-0.5 transition-transform"
          />
          Download CV
        </button>
      </main>

      {/* Footer */}
      <p className="fixed bottom-3 text-[9px] sm:text-[10px] tracking-[0.4em] uppercase text-slate-600 dark:text-neutral-500 font-medium">
        © {new Date().getFullYear()} {DATA.name}. All rights reserved.
      </p>
    </div>
  );
}
