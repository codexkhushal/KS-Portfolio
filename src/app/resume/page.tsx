"use client";

import React from "react";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import Link from "next/link";

const RESUME_PDF = "/Khushal_Sharma_Resume.pdf";

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-neutral-100 px-4 py-6 md:py-8">
      <div className="mx-auto flex h-[calc(100vh-3rem)] max-w-6xl flex-col gap-4 md:h-[calc(100vh-4rem)]">
        <div className="flex flex-col gap-3 border-3 border-black bg-white p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="neo-btn flex items-center justify-center gap-2 bg-white px-4 py-2 font-pixel text-[10px] text-black"
          >
            <ArrowLeft size={14} />
            <span>BACK TO LOBBY</span>
          </Link>

          <div className="flex flex-col gap-2 sm:flex-row">
            <a
              href={RESUME_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn flex items-center justify-center gap-2 bg-[#d5a6ff] px-4 py-2 font-pixel text-[10px] text-black"
            >
              <ExternalLink size={14} />
              <span>OPEN PDF</span>
            </a>
            <a
              href={RESUME_PDF}
              download="Khushal_Sharma_Resume.pdf"
              className="neo-btn flex items-center justify-center gap-2 bg-[#ffe58f] px-4 py-2 font-pixel text-[10px] text-black"
            >
              <Download size={14} />
              <span>DOWNLOAD</span>
            </a>
          </div>
        </div>

        <section className="min-h-0 flex-1 border-3 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <object
            data={`${RESUME_PDF}#toolbar=1&navpanes=0`}
            type="application/pdf"
            className="h-full w-full"
            aria-label="Khushal Sharma resume PDF preview"
          >
            <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
              <p className="font-pixel text-[10px] text-black">
                PDF PREVIEW IS NOT AVAILABLE IN THIS BROWSER.
              </p>
              <a
                href={RESUME_PDF}
                download="Khushal_Sharma_Resume.pdf"
                className="neo-btn bg-[#ffe58f] px-4 py-2 font-pixel text-[10px] text-black"
              >
                DOWNLOAD RESUME
              </a>
            </div>
          </object>
        </section>
      </div>
    </main>
  );
}
