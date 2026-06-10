import React from "react";
import { Award, Briefcase, BookOpen } from "lucide-react";

export const AboutView: React.FC = () => {
  const skills = [
    { name: "Java", tooltip: "Class-Based Object-Oriented Language" },
    { name: "C++", tooltip: "High-Performance Systems Language" },
    { name: "JavaScript", tooltip: "Dynamic Multi-Paradigm Web Language" },
    { name: "React.js", tooltip: "Component-Based Web UI Library" },
    { name: "Spring Boot", tooltip: "Microservices Java Framework" },
    { name: "Spring Security", tooltip: "Robust Auth & Access Control" },
    { name: "JWT", tooltip: "Secure, Compact JSON Web Tokens" },
    { name: "REST APIs", tooltip: "Stateless HTTP Web Services" },
    { name: "WebSockets", tooltip: "Real-Time Bi-directional Communication" },
    { name: "MySQL", tooltip: "Open-Source Relational Database (RDBMS)" },
    { name: "Docker", tooltip: "OS-Level Containerization Platform" },
    { name: "Git", tooltip: "Distributed Version Control System" },
    { name: "Vercel", tooltip: "Serverless Frontend Hosting Platform" },
    { name: "ZXing", tooltip: "Multi-Format Barcode/QR Reader Library" },
    { name: "DSA", tooltip: "Data Structures & Algorithmic Design" },
    { name: "OOP", tooltip: "Object-Oriented Programming Paradigm" },
    { name: "DBMS", tooltip: "Database Management System Software" },
    { name: "Networks", tooltip: "Interconnected Data Exchange Protocols" },
    { name: "OS", tooltip: "System Software Managing Hardware Assets" },
    { name: "Agentic AI", tooltip: "Multi-Agent Orchestration & Development Workflows" },
    { name: "Antigravity", tooltip: "Advanced Agentic Coding Environment" },
    { name: "Claude Code", tooltip: "CLI-Based Agentic Developer Agent" },
    { name: "Cursor / Codex", tooltip: "AI-Native Code Editing Environments" },
    { name: "Gemini & ChatGPT", tooltip: "Advanced LLMs for Pair Programming" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-3 py-6 md:px-6 md:py-20 select-none custom-cursor">
      {/* Bio Section */}
      <div className="mb-6 md:mb-16">
        <h1 className="font-pixel text-sm sm:text-base md:text-2xl font-black text-black tracking-wide mb-4 leading-normal uppercase">
          Hi, my name is Khushal Sharma.
        </h1>
        <h2 className="font-pixel text-xs sm:text-base md:text-xl text-[#7d1c2b] mb-4 md:mb-8 leading-relaxed">
          I build scalable products, not just websites.
        </h2>
        <div className="font-sans text-sm md:text-base text-neutral-700 space-y-4 max-w-2xl leading-relaxed">
          <div className="bg-neutral-50 p-4 md:p-6 neo-border neo-shadow-lg rounded-lg relative overflow-hidden">
            {/* Terminal Top Bar decoration */}
            <div className="flex gap-1.5 px-3 py-1.5 border-b border-black/10 -mx-4 -mt-4 md:-mx-6 md:-mt-6 mb-4 bg-neutral-100 items-center justify-between font-pixel text-[8px] text-neutral-400">
              <span className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 border border-black/20" />
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 border border-black/20" />
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 border border-black/20" />
              </span>
              <span>BIO_MODULE.EXE</span>
              <span className="w-8" />
            </div>

            <p className="mb-4">
              <strong>Full-stack Software Engineer</strong> with hands-on experience shipping production-grade applications end-to-end. Independently built and deployed <strong>GymNexus</strong> — a <strong>live SaaS platform</strong> with <strong>JWT security</strong>, <strong>QR access</strong>, and <strong>automated email workflows</strong>.
            </p>
            <p className="mb-4">
              Pioneering <strong>agentic workflows</strong> by setting up <strong>multi-agent systems</strong> (such as <strong>Claude agents</strong>) to orchestrate and automate development cycles. Proficient with <strong>command-line developer agents</strong> and <strong>AI-native IDEs</strong> including <strong>Antigravity</strong>, <strong>Cursor</strong>, <strong>Codex</strong>, <strong>Claude Code</strong>, <strong>Gemini</strong>, and <strong>ChatGPT</strong>.
            </p>
            <p className="mb-4">
              Solved <strong>DSA problems</strong> with strong foundations in <strong>OOP</strong>, <strong>DBMS</strong>, and <strong>REST API architecture</strong>. Seeking <strong>SDE roles</strong>.
            </p>
            <div className="mt-6 pt-4 border-t border-dashed border-black/10 flex items-center justify-center">
              <span className="font-pixel text-[8px] text-green-600 uppercase tracking-widest animate-pulse">
                ● seeking SDE / software engineer roles
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid containing Experience and Arsenal */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mt-6 md:mt-12">
        {/* Left Column: Tech Arsenal */}
        <div className="bg-white p-4 md:p-6 neo-border neo-shadow">
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="w-6 h-6 stroke-[2.5px] text-black" />
            <h3 className="font-pixel text-xs md:text-sm text-black uppercase tracking-wider font-bold">
              Tech Arsenal
            </h3>
          </div>
          <p className="font-sans text-xs md:text-sm text-neutral-500 mb-6">
            Here are the core technologies I build with on a daily basis:
          </p>
          <div className="flex flex-wrap gap-x-3 gap-y-4">
            {skills.map((skill) => (
              <div key={skill.name} className="relative group inline-block">
                <span className="px-3.5 py-1.5 bg-[#f8f8f8] neo-border rounded-md font-pixel text-[9px] text-black font-semibold hover:bg-[#d5a6ff] hover:-translate-y-0.5 transition-all cursor-pointer block">
                  {skill.name}
                </span>
                
                {/* Custom Retro Tooltip Bubble */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 bg-black text-white font-pixel text-[7px] tracking-wide rounded-md border-2 border-black shadow-[2px_2px_0px_0px_#ffe58f] opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-150 whitespace-nowrap z-30 transform translate-y-1 group-hover:translate-y-0">
                  {skill.tooltip}
                  {/* Arrow indicator */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Achievements & Education */}
        <div className="flex flex-col gap-6">
          {/* Achievements Card */}
          <div className="bg-white p-4 md:p-6 neo-border neo-shadow flex-1 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-6 h-6 stroke-[2.5px] text-black" />
              <h3 className="font-pixel text-xs md:text-sm text-black uppercase tracking-wider font-bold">
                Achievements
              </h3>
            </div>
            
            <div className="space-y-4 flex-1 flex flex-col justify-center">
              <div className="flex gap-4">
                <div className="w-2.5 h-2.5 bg-[#7d1c2b] neo-border mt-1.5 shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-sm text-black">
                    450+ <a href="https://leetcode.com/u/codexkhushal/" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#ffa116] transition-colors">LeetCode</a> Problems Solved
                  </h4>
                  <p className="font-sans text-xs text-neutral-500">
                    Consistent algorithmic practice & DSA mastery
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-2.5 h-2.5 bg-[#ffe58f] neo-border mt-1.5 shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-sm text-black">
                    <a href="https://drive.google.com/drive/folders/1bWceOW2xRaHhisVTLXJqDCmTtNheueqU?usp=drive_link" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-[#ffe58f] transition-colors">
                      NPTEL Cloud Computing Certified
                    </a>
                  </h4>
                  <p className="font-sans text-xs text-neutral-500">
                    Distributed systems & cloud service architectures
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-2.5 h-2.5 bg-[#d5a6ff] neo-border mt-1.5 shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-sm text-black">
                    <a href="https://storage.googleapis.com/swayam-node2-production_certificates/examform/certificates/ns_ntr24_ed44/2415130018967_ntr24_ed44.pdf?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=sa-google-drive%40swayam-node2-production.iam.gserviceaccount.com%2F20260610%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20260610T080152Z&X-Goog-Expires=300&X-Goog-SignedHeaders=host&X-Goog-Signature=d5bd27b02969e945cda520bdf623aa875a70c61621b87c0571d994b6692c4627bf5f5b9a880fd89ff1226c327a5b199e57efe22b93ec3f4c5e6c63565f81e93262e0ba95d881d8bcab4fb3ed57c9cb449d78df3f9335d447272916d3c4d373ab3aa09aae053ce12b91880b49aa5a6eb096844172a4daed60911bc518ac5308aaec421f9412dbcf1e2c4e3836b94754b5b6b2e81413f42f3fddd28526fba5a41ab8657fab10e2ee6ab22aad556edcb4d3cbd3684fe4dd4f48c065ad8040fccd025b541f9bbc0e6fab8b390adf13e48716010e712aedceb94e5cfa69deaae87b9b7c6c3c31f3f024a46f03133ce0b43c8656af30c6446e1c65f4f9a5a5e2979f02" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-[#d5a6ff] transition-colors">
                      NPTEL Internet of Things Certified
                    </a>
                  </h4>
                  <p className="font-sans text-xs text-neutral-500">
                    Sensor interfacing & IoT network architectures
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Education Card */}
          <div className="bg-white p-4 md:p-6 neo-border neo-shadow flex-1 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="w-6 h-6 stroke-[2.5px] text-black" />
              <h3 className="font-pixel text-xs md:text-sm text-black uppercase tracking-wider font-bold">
                Education
              </h3>
            </div>
            
            <div className="space-y-4 flex-1 flex flex-col justify-center">
              <div className="flex gap-4">
                <div className="w-2.5 h-2.5 bg-[#d5a6ff] neo-border mt-1.5 shrink-0" />
                <div className="flex-1">
                  <div className="flex justify-between items-baseline flex-wrap gap-x-2">
                    <h4 className="font-sans font-bold text-sm text-black">
                      <a
                        href="https://chandigarhuniversity.cuchd.in/?utm_source=Google&utm_medium=GSN&utm_campaign=CUM2526JU-Mar-Chandigarh-University-Common-LG-RMKT-Google-GSN-ZA-Anurag-CU_Moh-BrandKwds-Mohali_Chd-Kwds-cuchd-Z0ABC&campaignID=23704591136&adgroupid=192125071582&ad_id=802896535847&gad_source=1&gad_campaignid=23704591136&gbraid=0AAAAADj6Ic-SzxRPu8kxREE8QAkrKUyl-&gclid=CjwKCAjw857RBhAgEiwAI-1yKJ0P2jLBu4Zetn-3xebqn3ysFUqPRek_aCJ9h43QxKd2gdsesjurIhoCuYIQAvD_BwE"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline hover:text-[#7d1c2b] transition-colors"
                      >
                        Chandigarh University
                      </a>
                    </h4>
                    <span className="font-sans text-[10px] text-neutral-500 shrink-0">
                      2022 – 2026
                    </span>
                  </div>
                  <p className="font-sans text-xs text-neutral-600">
                    B.E. Computer Science & Engineering (7.82 CGPA)
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-2.5 h-2.5 bg-[#ffe58f] neo-border mt-1.5 shrink-0" />
                <div className="flex-1">
                  <div className="flex justify-between items-baseline flex-wrap gap-x-2">
                    <h4 className="font-sans font-bold text-sm text-black">
                      <a
                        href="https://www.goodshepherdpublicschool.in/home.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline hover:text-[#7d1c2b] transition-colors"
                      >
                        Good Shepherd Public School
                      </a>
                    </h4>
                    <span className="font-sans text-[10px] text-neutral-500 shrink-0">
                      2021 – 2022
                    </span>
                  </div>
                  <p className="font-sans text-xs text-neutral-600">
                    Class XII – CBSE
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-2.5 h-2.5 bg-[#7d1c2b] neo-border mt-1.5 shrink-0" />
                <div className="flex-1">
                  <div className="flex justify-between items-baseline flex-wrap gap-x-2">
                    <h4 className="font-sans font-bold text-sm text-black">
                      <a
                        href="https://www.goodshepherdpublicschool.in/home.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline hover:text-[#7d1c2b] transition-colors"
                      >
                        Good Shepherd Public School
                      </a>
                    </h4>
                    <span className="font-sans text-[10px] text-neutral-500 shrink-0">
                      2019 – 2020
                    </span>
                  </div>
                  <p className="font-sans text-xs text-neutral-600">
                    Class X – CBSE
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
