"use client";

import React from "react";
import { ArrowLeft, Printer } from "lucide-react";
import Link from "next/link";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-neutral-100 py-10 print:py-0 print:bg-white select-text">
      
      {/* Floating Toolbar (Hidden when printing) */}
      <div className="max-w-[800px] mx-auto mb-6 flex justify-between items-center px-4 print:hidden">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-black font-pixel text-[10px] text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
        >
          <ArrowLeft size={12} />
          <span>BACK TO LOBBY</span>
        </Link>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 px-4 py-2 bg-[#ffe58f] border-2 border-black font-pixel text-[10px] text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
        >
          <Printer size={12} />
          <span>PRINT / SAVE PDF</span>
        </button>
      </div>

      {/* Main Resume Sheet */}
      <div className="max-w-[800px] mx-auto bg-white p-12 md:p-16 border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] print:border-none print:shadow-none print:p-0 font-serif text-[#111111]">
        
        {/* Header Name & Contact Info */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-normal tracking-wide text-black uppercase font-sans font-semibold">
            KHUSHAL SHARMA
          </h1>
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs md:text-sm font-sans text-neutral-600 mt-3 border-b border-neutral-300 pb-4">
            <a href="mailto:khushal.sharma7493@gmail.com" className="underline hover:text-black">
              khushal.sharma7493@gmail.com
            </a>
            <span>•</span>
            <span>+91-9414240434</span>
            <span>•</span>
            <a href="https://github.com/codexkhushal" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
              github.com/codexkhushal
            </a>
            <span>•</span>
            <a href="https://linkedin.com/in/khushall" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
              linkedin.com/in/khushall
            </a>
            <span>•</span>
            <a href="https://leetcode.com/u/codexkhushal" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
              leetcode.com/u/codexkhushal
            </a>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#0052cc] border-b border-neutral-300 pb-1 mb-2 font-sans">
            SUMMARY
          </h2>
          <p className="text-[13px] leading-relaxed text-neutral-800">
            Full-stack Software Engineer with hands-on experience shipping production-grade applications end-to-end. Independently
            built and deployed GymNexus — a live SaaS platform with JWT security, QR access, and automated email workflows. Experienced
            in setting up AI multi-agent workflows (Claude agents) and leveraging AI-native environments (Antigravity, Cursor, Codex,
            Claude Code, Gemini, ChatGPT) to accelerate development. Solved DSA problems with strong foundations in OOP, DBMS, and REST API architecture. Seeking SDE roles.
          </p>
        </div>

        {/* Technical Skills */}
        <div className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#0052cc] border-b border-neutral-300 pb-1 mb-2 font-sans">
            TECHNICAL SKILLS
          </h2>
          <div className="space-y-1.5 text-[13px] text-neutral-800">
            <p>
              <strong className="font-sans font-bold text-xs text-black">Languages:</strong> C++, Java
            </p>
            <p>
              <strong className="font-sans font-bold text-xs text-black">Frontend:</strong> React.js, HTML, CSS
            </p>
            <p>
              <strong className="font-sans font-bold text-xs text-black">Backend:</strong> Spring Boot, Spring Security, JWT, REST API, WebSockets
            </p>
            <p>
              <strong className="font-sans font-bold text-xs text-black">Databases:</strong> MySQL
            </p>
            <p>
              <strong className="font-sans font-bold text-xs text-black">AI & Agentic Tools:</strong> Claude Agents (Multi-Agent workflows), Antigravity, Cursor, Codex, Claude Code, Gemini, ChatGPT
            </p>
            <p>
              <strong className="font-sans font-bold text-xs text-black">Tools:</strong> Git, Docker, IntelliJ IDEA, Vercel, ZXing
            </p>
            <p>
              <strong className="font-sans font-bold text-xs text-black">Coursework:</strong> DSA, OOP, DBMS, Computer Networks, Operating Systems
            </p>
          </div>
        </div>

        {/* Projects */}
        <div className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#0052cc] border-b border-neutral-300 pb-1 mb-3 font-sans">
            PROJECTS
          </h2>
          <div className="space-y-5">
            {/* GymNexus */}
            <div>
              <div className="flex justify-between items-baseline font-sans">
                <span className="text-[13px] font-bold text-black">
                  <a href="https://github.com/codexkhushal" target="_blank" rel="noopener noreferrer" className="underline text-blue-600 hover:text-blue-800">
                    GymNexus
                  </a>{" "}
                  | <span className="font-normal text-neutral-600">Live Demo</span>
                </span>
                <span className="text-[11px] italic text-neutral-500">
                  React.js · Spring Boot · Java · MySQL · Spring Security (JWT) · REST API
                </span>
              </div>
              <ul className="list-disc pl-5 mt-1.5 space-y-1 text-[13px] text-neutral-800">
                <li>
                  <strong>Built</strong> a gym management SaaS covering member lifecycle, financial ledgers, and automated profile archiving — deployed live on Vercel.
                </li>
                <li>
                  <strong>Automated</strong> daily membership audits via Spring @Scheduled cron jobs, triggering async HTML email notifications through JavaMailSender — eliminating all manual follow-ups.
                </li>
                <li>
                  <strong>Secured</strong> the platform with Spring Security + JWT and integrated ZXing to generate digital QR access passes, replacing manual entry at the gym gate.
                </li>
                <li>
                  <strong>Implemented</strong> RBAC with JWT on the backend and localStorage role-decoding in React, restricting Admin-only UI components from standard staff views.
                </li>
              </ul>
            </div>

            {/* CampusKart */}
            <div>
              <div className="flex justify-between items-baseline font-sans">
                <span className="text-[13px] font-bold text-black">CampusKart</span>
                <span className="text-[11px] italic text-neutral-500">
                  React.js · Spring Boot · MySQL · WebSockets · REST API
                </span>
              </div>
              <ul className="list-disc pl-5 mt-1.5 space-y-1 text-[13px] text-neutral-800">
                <li>
                  <strong>Designed and developed</strong> a college marketplace web application enabling peer to peer buying, selling and service exchange within the campus.
                </li>
                <li>
                  <strong>Developed</strong> backend services using Spring Boot and REST APIs with layered architecture; explored migration feasibility to MySQL for scalable data storage.
                </li>
                <li>
                  <strong>Implemented</strong> a real-time chat feature using WebSockets and a secure payment mechanism, enhancing user interaction with trust.
                </li>
              </ul>
            </div>

            {/* TrueWire */}
            <div>
              <div className="flex justify-between items-baseline font-sans">
                <span className="text-[13px] font-bold text-black">TrueWire</span>
                <span className="text-[11px] italic text-neutral-500">
                  HTML5 · CSS · JavaScript · News API
                </span>
              </div>
              <ul className="list-disc pl-5 mt-1.5 space-y-1 text-[13px] text-neutral-800">
                <li>
                  <strong>Fetched</strong> live headlines across 8+ categories via a public News API; lazy-rendered cards on selection, keeping load under 50 KB with zero framework dependency.
                </li>
                <li>
                  <strong>Achieved</strong> full responsiveness across mobile, tablet, and desktop using pure CSS — no framework overhead.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#0052cc] border-b border-neutral-300 pb-1 mb-3 font-sans">
            EDUCATION
          </h2>
          <div className="space-y-2.5 text-[13px] text-neutral-800">
            <div className="flex justify-between font-sans">
              <div>
                <strong>Chandigarh University</strong> — B.E. Computer Science & Engineering
              </div>
              <div className="text-neutral-500 text-[11px]">Aug 2022 – April 2026</div>
            </div>
            <div className="flex justify-between font-sans">
              <div>
                <strong>Good Shepherd Public School</strong> — Class XII – CBSE
              </div>
              <div className="text-neutral-500 text-[11px]">2021 – 2022</div>
            </div>
            <div className="flex justify-between font-sans">
              <div>
                <strong>Good Shepherd Public School</strong> — Class X – CBSE
              </div>
              <div className="text-neutral-500 text-[11px]">2019 – 2020</div>
            </div>
          </div>
        </div>

        {/* Achievements & Certifications */}
        <div className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#0052cc] border-b border-neutral-300 pb-1 mb-2 font-sans">
            ACHIEVEMENTS & CERTIFICATIONS
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-[13px] text-neutral-800">
            <li>
              <strong>450+ DSA problems</strong> solved on <a href="https://leetcode.com/u/codexkhushal" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">LeetCode</a> — consistent algorithmic practice.
            </li>
            <li>
              <strong>Cloud Computing</strong> — NPTEL (IIT-backed): distributed systems, virtualisation, and cloud service models.
            </li>
            <li>
              <strong>Internet of Things</strong> — NPTEL: IoT architecture, sensor interfacing, and real-world use cases.
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}
