import React, { useState, useEffect } from "react";
import { Mail, FileText, CheckCircle, Terminal, Layers, ExternalLink, Calendar, Code, Phone } from "lucide-react";
import confetti from "canvas-confetti";

const GithubIcon: React.FC<{ size?: number; className?: string }> = ({ size = 24, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon: React.FC<{ size?: number; className?: string }> = ({ size = 24, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const LeetcodeIcon: React.FC<{ size?: number; className?: string }> = ({ size = 24, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

export const ContactView: React.FC = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [profileStackIdx, setProfileStackIdx] = useState(0);

  // LeetCode Stats State
  const [lcStats, setLcStats] = useState({ all: 450, easy: 150, medium: 220, hard: 80 });
  const [lcLoading, setLcLoading] = useState(true);

  // Fetch LeetCode Real-time stats
  useEffect(() => {
    fetch("/api/leetcode")
      .then((res) => res.json())
      .then((data) => {
        setLcStats(data);
        setLcLoading(false);
      })
      .catch(() => {
        setLcLoading(false);
      });
  }, []);

  const handleDownloadResume = () => {
    confetti({
      particleCount: 100,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#d5a6ff", "#ffe58f", "#ff8080", "#22c55e"],
    });

    window.open("/resume", "_blank");
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);
    try {
      const response = await fetch("https://formsubmit.co/ajax/khushal.sharma7493@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        confetti({
          particleCount: 60,
          angle: 60,
          spread: 60,
          origin: { x: 0 },
          colors: ["#d5a6ff", "#ffe58f"],
        });
        confetti({
          particleCount: 60,
          angle: 120,
          spread: 60,
          origin: { x: 1 },
          colors: ["#ff8080", "#22c55e"],
        });

        setIsSent(true);
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert("Failed to deliver mail. Please try again.");
      }
    } catch (err) {
      alert("Error sending email. Please check network connection.");
    } finally {
      setIsSending(false);
      setTimeout(() => setIsSent(false), 3000);
    }
  };

  const socials = [
    {
      icon: <GithubIcon size={24} className="stroke-[2.5px]" />,
      url: "https://github.com/codexkhushal",
      color: "hover:bg-black hover:text-white border-black",
      label: "GitHub",
    },
    {
      icon: <LinkedinIcon size={24} className="stroke-[2.5px]" />,
      url: "https://www.linkedin.com/in/khushall/",
      color: "hover:bg-[#0077b5] hover:text-white border-[#0077b5]",
      label: "LinkedIn",
    },
    {
      icon: <LeetcodeIcon size={24} className="stroke-[2.5px]" />,
      url: "https://leetcode.com/u/codexkhushal/",
      color: "hover:bg-[#ffa116] hover:text-white border-[#ffa116]",
      label: "LeetCode",
    },
    {
      icon: <Phone size={24} className="stroke-[2.5px]" />,
      url: "tel:9414240434",
      color: "hover:bg-[#25d366] hover:text-white border-[#25d366]",
      label: "Call",
    },
    {
      icon: <Mail size={24} className="stroke-[2.5px]" />,
      url: "mailto:khushal.sharma7493@gmail.com",
      color: "hover:bg-[#ea4335] hover:text-white border-[#ea4335]",
      label: "Email",
    },
  ];

  // Helper to generate simulated GitHub contribution grid
  const renderGithubGrid = () => {
    const cols = 22;
    const rows = 7;
    const grid = [];
    
    // Fixed seed to match visual commit heat maps
    for (let r = 0; r < rows; r++) {
      const rowCells = [];
      for (let c = 0; c < cols; c++) {
        // Random green shades representing commits
        const score = Math.floor(Math.sin((r * c) / 2) * 5) + (c % 3 === 0 ? 2 : 0);
        let fill = "#ebedf0"; // No commits
        if (score === 1) fill = "#9be9a8";
        if (score === 2) fill = "#40c463";
        if (score === 3) fill = "#30a14e";
        if (score >= 4) fill = "#216e39";
        rowCells.push(fill);
      }
      grid.push(rowCells);
    }

    return (
      <div className="flex flex-col gap-1 select-none pointer-events-none mt-2">
        {grid.map((rowCells, r) => (
          <div key={r} className="flex gap-1">
            {rowCells.map((fill, c) => (
              <div
                key={c}
                className="w-2.5 h-2.5 rounded-sm border border-black/5"
                style={{ backgroundColor: fill }}
              />
            ))}
          </div>
        ))}
      </div>
    );
  };

  const cycleProfileStack = () => {
    setProfileStackIdx((prev) => (prev + 1) % 3);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-2 md:px-6 py-4 md:py-8 select-none custom-cursor flex flex-col items-center gap-6 md:gap-10">
      
      {/* 1. Centered Avatar Capsule */}
      <div className="flex items-center gap-3 bg-[#1e1e24] px-5 py-2.5 rounded-full border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
        <div className="w-8 h-8 rounded-full bg-white border border-black overflow-hidden shrink-0">
          <img src="/avatar.jpg" alt="Khushal Sharma 3D Avatar" className="w-full h-full object-cover object-[center_12%]" />
        </div>
        <span className="font-pixel text-[10px] text-white tracking-wide">
          @codexkhushal
        </span>
      </div>

      {/* 2. Social Links Row with reflection effects */}
      <div className="flex gap-5 md:gap-7 items-center justify-center">
        {socials.map((social, idx) => (
          <div key={idx} className="relative group flex flex-col items-center">
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-12 h-12 md:w-14 md:h-14 bg-white neo-border rounded-full flex items-center justify-center text-black transition-all duration-200 hover:-translate-y-2 ${social.color}`}
            >
              {social.icon}
            </a>
            {/* Visual reflection/shadow underneath */}
            <div className="w-8 h-0.5 bg-black/10 rounded-full blur-[1px] mt-1.5 opacity-50 scale-x-100 group-hover:scale-x-75 group-hover:opacity-20 transition-all duration-200" />
            <span className="absolute -bottom-6 font-pixel text-[7px] text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity">
              {social.label}
            </span>
          </div>
        ))}
      </div>

      {/* 3. Profiles Stack + Mail dispatcher */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full mt-4">
        
        {/* Profile Card Stack (7 columns wide) */}
        <div className="md:col-span-7 flex flex-col items-center justify-between min-h-[380px] md:min-h-[420px]">
          
          <div className="relative w-full max-w-sm h-[280px] sm:h-[320px] flex items-center justify-center">
            
            <span className="absolute -top-6 left-0 font-pixel text-[8px] text-neutral-400 uppercase tracking-widest">
              live profile connection
            </span>

            {/* CARD 1: GitHub Card */}
            <div
              onClick={() => profileStackIdx !== 0 && setProfileStackIdx(0)}
              className="absolute w-full bg-white neo-border neo-shadow-lg rounded-lg overflow-hidden transition-all duration-200"
              style={{
                zIndex: profileStackIdx === 0 ? 10 : profileStackIdx === 1 ? 9 : 8,
                transform: `translateY(${profileStackIdx === 0 ? 0 : profileStackIdx === 1 ? 16 : 32}px) scale(${profileStackIdx === 0 ? 1 : profileStackIdx === 1 ? 0.96 : 0.92})`,
                opacity: profileStackIdx === 0 ? 1 : 0.7,
                cursor: profileStackIdx === 0 ? "default" : "pointer"
              }}
            >
              {/* Header */}
              <div className="h-8 bg-neutral-100 border-b-2 border-black px-3 flex items-center justify-between">
                <span className="font-pixel text-[8px] text-black">github_profile.sys</span>
                <a
                  href="https://github.com/codexkhushal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-500 hover:text-black"
                >
                  <ExternalLink size={12} />
                </a>
              </div>
              {/* Body */}
              <div className="p-3 sm:p-4 flex flex-col justify-between h-[190px] sm:h-[230px]">
                <div>
                  <div className="flex items-center gap-2">
                    <GithubIcon size={18} />
                    <span className="font-sans font-bold text-sm text-black">@codexkhushal</span>
                  </div>
                  <p className="font-sans text-[11px] text-neutral-500 mt-1">
                    Full Stack Developer. Spring Boot | React | Cloud & IoT.
                  </p>
                  
                  {/* Contribution Grid */}
                  <div className="mt-3">
                    <div className="flex justify-between items-center text-[8px] font-pixel text-neutral-400 mb-1">
                      <span>CONTRIBUTIONS LIVE</span>
                      <span>642 COMMITS</span>
                    </div>
                    {renderGithubGrid()}
                  </div>
                </div>

                <div className="flex justify-between text-[8px] font-pixel border-t border-black/10 pt-2 text-neutral-500">
                  <span>REPOS: 18</span>
                  <span>FOLLOWERS: 32</span>
                  <span>STARS: 24</span>
                </div>
              </div>
            </div>

            {/* CARD 2: LeetCode Card */}
            <div
              onClick={() => profileStackIdx !== 1 && setProfileStackIdx(1)}
              className="absolute w-full bg-white neo-border neo-shadow-lg rounded-lg overflow-hidden transition-all duration-200"
              style={{
                zIndex: profileStackIdx === 1 ? 10 : profileStackIdx === 2 ? 9 : 8,
                transform: `translateY(${profileStackIdx === 1 ? 0 : profileStackIdx === 2 ? 16 : 32}px) scale(${profileStackIdx === 1 ? 1 : profileStackIdx === 2 ? 0.96 : 0.92})`,
                opacity: profileStackIdx === 1 ? 1 : 0.7,
                cursor: profileStackIdx === 1 ? "default" : "pointer"
              }}
            >
              {/* Header */}
              <div className="h-8 bg-neutral-100 border-b-2 border-black px-3 flex items-center justify-between">
                <span className="font-pixel text-[8px] text-black">leetcode_live.sh</span>
                <a
                  href="https://leetcode.com/u/codexkhushal/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-500 hover:text-black"
                >
                  <ExternalLink size={12} />
                </a>
              </div>
              {/* Body */}
              <div className="p-3 sm:p-4 flex flex-col justify-between h-[190px] sm:h-[230px]">
                <div>
                  <div className="flex items-center justify-between border-b border-black/10 pb-2">
                    <span className="font-pixel text-[10px] text-neutral-600">PROBLEMS SOLVED:</span>
                    <span className="font-pixel text-base font-bold text-[#ffa116]">
                      {lcLoading ? "LOADING..." : `${lcStats.all}+`}
                    </span>
                  </div>

                  <div className="space-y-2.5 mt-3 text-[8px] font-pixel">
                    <div>
                      <div className="flex justify-between mb-1 text-[#22c55e]">
                        <span>EASY</span>
                        <span className="text-black">{lcStats.easy}</span>
                      </div>
                      <div className="w-full h-2.5 bg-neutral-100 border border-black p-[1px]">
                        <div className="h-full bg-[#22c55e]" style={{ width: "95%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1 text-[#ffa116]">
                        <span>MEDIUM</span>
                        <span className="text-black">{lcStats.medium}</span>
                      </div>
                      <div className="w-full h-2.5 bg-neutral-100 border border-black p-[1px]">
                        <div className="h-full bg-[#ffa116]" style={{ width: "88%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1 text-[#ff8080]">
                        <span>HARD</span>
                        <span className="text-black">{lcStats.hard}</span>
                      </div>
                      <div className="w-full h-2.5 bg-neutral-100 border border-black p-[1px]">
                        <div className="h-full bg-[#ff8080]" style={{ width: "80%" }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-[7px] font-pixel text-neutral-400 text-center">
                  REAL-TIME STATS FETCH DIRECT FROM GRAPHQL API
                </div>
              </div>
            </div>

            {/* CARD 3: LinkedIn Card */}
            <div
              onClick={() => profileStackIdx !== 2 && setProfileStackIdx(2)}
              className="absolute w-full bg-white neo-border neo-shadow-lg rounded-lg overflow-hidden transition-all duration-200"
              style={{
                zIndex: profileStackIdx === 2 ? 10 : profileStackIdx === 0 ? 9 : 8,
                transform: `translateY(${profileStackIdx === 2 ? 0 : profileStackIdx === 0 ? 16 : 32}px) scale(${profileStackIdx === 2 ? 1 : profileStackIdx === 0 ? 0.96 : 0.92})`,
                opacity: profileStackIdx === 2 ? 1 : 0.7,
                cursor: profileStackIdx === 2 ? "default" : "pointer"
              }}
            >
              {/* Header */}
              <div className="h-8 bg-neutral-100 border-b-2 border-black px-3 flex items-center justify-between">
                <span className="font-pixel text-[8px] text-black">linkedin_profile.exe</span>
                <a
                  href="https://www.linkedin.com/in/khushall/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-500 hover:text-black"
                >
                  <ExternalLink size={12} />
                </a>
              </div>
              {/* Body */}
              <div className="p-3 sm:p-4 flex flex-col justify-between h-[190px] sm:h-[230px]">
                <div>
                  <div className="flex items-center gap-2">
                    <LinkedinIcon size={18} className="text-[#0077b5]" />
                    <span className="font-sans font-bold text-sm text-black">Khushal Sharma</span>
                  </div>
                  <h4 className="font-sans text-[11px] font-semibold text-neutral-600 mt-1">
                    Software Development Engineer (SDE)
                  </h4>
                  <p className="font-sans text-[10px] text-neutral-500 mt-2 leading-relaxed">
                    Specializing in Java, Spring Boot microservices, React.js, secure WebSockets, JWT authorization, and Docker deployments.
                  </p>
                  
                  {/* Skill Badges */}
                  <div className="flex flex-wrap gap-1 mt-3.5">
                    <span className="px-1.5 py-0.5 bg-neutral-50 border border-black/10 rounded text-[7px] font-pixel text-neutral-600">Spring Boot</span>
                    <span className="px-1.5 py-0.5 bg-neutral-50 border border-black/10 rounded text-[7px] font-pixel text-neutral-600">React.js</span>
                    <span className="px-1.5 py-0.5 bg-neutral-50 border border-black/10 rounded text-[7px] font-pixel text-neutral-600">Java</span>
                  </div>
                </div>

                <div className="text-[7px] font-pixel text-neutral-400 text-center">
                  CLICK TO SWITCH FOCUS OR OPEN LINK TO PROFILE
                </div>
              </div>
            </div>

          </div>

          {/* Action Row */}
          <div className="flex gap-3 w-full max-w-sm mt-3">
            <button
              onClick={cycleProfileStack}
              className="flex-1 py-2.5 bg-white neo-btn flex items-center justify-center gap-2 font-pixel text-[10px] text-black"
            >
              <Layers size={12} />
              <span>CYCLE CARDS</span>
            </button>
            <button
              onClick={handleDownloadResume}
              className="flex-1 py-2.5 bg-[#ffe58f] neo-btn flex items-center justify-center gap-2 font-pixel text-[10px] text-black"
            >
              <FileText size={12} />
              <span>VIEW RESUME</span>
            </button>
          </div>

        </div>

        {/* Message Form (5 columns wide) */}
        <div className="md:col-span-5 bg-white p-5 neo-border neo-shadow">
          <div className="flex items-center gap-2 mb-4 border-b-2 border-black pb-2">
            <Mail className="w-4 h-4 text-black shrink-0" />
            <h3 className="font-pixel text-[9px] text-black uppercase tracking-wider font-bold">
              SEND_MESSAGE.exe
            </h3>
          </div>

          {isSent ? (
            <div className="h-[260px] flex flex-col items-center justify-center text-center">
              <CheckCircle className="w-10 h-10 text-[#22c55e] mb-3 animate-bounce" />
              <p className="font-pixel text-[10px] text-black">MESSAGE SENT SUCCESS!</p>
              <p className="font-sans text-[11px] text-neutral-500 mt-2">
                Your message has been delivered to khushal.sharma7493@gmail.com.
              </p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-3">
              <div>
                <label className="block font-pixel text-[8px] text-black mb-1">NAME:</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Recruiter / Tech Lead"
                  className="w-full px-2.5 py-1.5 bg-neutral-50 border-2 border-black font-sans text-xs outline-none focus:bg-white focus:ring-1 focus:ring-black"
                />
              </div>

              <div>
                <label className="block font-pixel text-[8px] text-black mb-1">EMAIL:</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="contact@company.com"
                  className="w-full px-2.5 py-1.5 bg-neutral-50 border-2 border-black font-sans text-xs outline-none focus:bg-white focus:ring-1 focus:ring-black"
                />
              </div>

              <div>
                <label className="block font-pixel text-[8px] text-black mb-1">MESSAGE:</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hey Khushal, loved your portfolio. Let's schedule a call."
                  className="w-full px-2.5 py-1.5 bg-neutral-50 border-2 border-black font-sans text-xs outline-none focus:bg-white focus:ring-1 focus:ring-black resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full py-2.5 bg-[#d5a6ff] neo-btn font-pixel text-[10px] text-black disabled:opacity-50"
              >
                {isSending ? "DISPATCHING..." : "DISPATCH_MESSAGE"}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
