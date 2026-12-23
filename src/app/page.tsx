"use client";

import { useState } from "react";

type SectionKey = "about" | "thoughts" | "reading";

interface Venture {
  name: string;
  tag?: string;
  href: string;
}

interface Thought {
  title: string;
  date?: string;
  href: string;
}

interface Book {
  title: string;
  author?: string;
}

/**
 * Add your startup(s) here when ready.
 * Example:
 * { name: "acme", tag: "founder", href: "https://acme.com" }
 */
const VENTURES: Venture[] = [];

/**
 * Add links to your X articles or tweets here.
 * Example:
 * { title: "on leverage and asymmetric bets", date: "dec 2026", href: "https://x.com/ayushkumarrrrr/status/..." }
 */
const THOUGHTS: Thought[] = [];

const BOOKS: Book[] = [
  { title: "the count of monte cristo", author: "alexandre dumas" },
  { title: "the bhagavad gita" },
  { title: "influence", author: "robert cialdini" },
  { title: "superintelligence", author: "nick bostrom" },
  { title: "a thousand splendid suns", author: "khaled hosseini" },
];

const SOCIALS = [
  { label: "x", href: "https://x.com/ayushkumarrrrr", external: true },
  {
    label: "email",
    href: "mailto:ayushkumarexclusive@gmail.com",
    external: false,
  },
];

const SECTIONS: {
  key: SectionKey;
  label: string;
  content: React.ReactNode;
}[] = [
  {
    key: "about",
    label: "about",
    content: (
      <div className="space-y-2.5 text-[13.5px] leading-[1.7] text-[#8E8E8A]">
        <p>
          building and experimenting with ai. interested in capital markets and
          technology.
        </p>
        <p>
          studying finance at banaras hindu university. learning russian.
        </p>
        <p>
          away from work: reading, swimming, and geoguessr.
        </p>
      </div>
    ),
  },
  {
    key: "thoughts",
    label: "thoughts",
    content:
      THOUGHTS.length > 0 ? (
        <ul className="space-y-2.5">
          {THOUGHTS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link flex items-baseline justify-between gap-4 text-[13.5px] leading-snug text-[#D4D4CF] hover:text-white transition-colors duration-200"
              >
                <span>
                  {item.title}
                  <span className="inline-block ml-1.5 text-[#52524E] group-hover/link:text-[#A8A8A2] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all duration-200">
                    ↗
                  </span>
                </span>
                {item.date && (
                  <span className="font-mono text-[11.5px] text-[#4E4E4A] shrink-0">
                    {item.date}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[13.5px] leading-[1.7] text-[#8E8E8A]">
          still pondering. thoughts and observations coming soon.
        </p>
      ),
  },
  {
    key: "reading",
    label: "reading",
    content: (
      <ul className="space-y-2">
        {BOOKS.map((book) => (
          <li key={book.title} className="text-[13.5px] leading-snug">
            <span className="text-[#C8C8C2]">{book.title}</span>
            {book.author && (
              <span className="font-mono text-[11.5px] text-[#52524E] ml-2">
                — {book.author}
              </span>
            )}
          </li>
        ))}
      </ul>
    ),
  },
];

function UnderlineGlow({ active = false }: { active?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-px w-full mt-1.5 origin-left bg-gradient-to-r from-white/90 via-white/45 to-transparent shadow-[0_0_8px_rgba(255,255,255,0.45)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        active
          ? "scale-x-100 opacity-45 group-hover:opacity-100"
          : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
      }`}
    />
  );
}

export default function Home() {
  const [openSection, setOpenSection] = useState<SectionKey | null>("about");

  const toggle = (key: SectionKey) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  return (
    <main className="min-h-screen w-full bg-black flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-[360px]">
        {/* Identity */}
        <header className="mb-11">
          <h1 className="text-[17px] font-medium tracking-[-0.02em] text-[#F5F5F4] leading-snug">
            ayush
          </h1>
          <p className="font-mono text-[12.5px] text-[#5A5A56] mt-1 tracking-[-0.01em]">
            ai &amp; markets
          </p>
        </header>

        {/* Work (t3.gg style featured slot, ready to link startups) */}
        <section aria-label="Work" className="group mb-7">
          <div className="mb-2.5">
            <h2 className="text-[15px] tracking-[-0.01em] text-[#F5F5F4]">
              work
            </h2>
            <UnderlineGlow />
          </div>
          {VENTURES.length > 0 ? (
            <ul className="space-y-2.5">
              {VENTURES.map((venture) => (
                <li key={venture.href}>
                  <a
                    href={venture.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/item flex items-baseline justify-between gap-4 text-[14px] tracking-[-0.01em] text-[#D4D4CF] hover:text-white transition-colors duration-200"
                  >
                    <span>
                      {venture.name}
                      <span className="inline-block ml-1.5 text-[#52524E] group-hover/item:text-[#A8A8A2] group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all duration-200">
                        ↗
                      </span>
                    </span>
                    {venture.tag && (
                      <span className="font-mono text-[11.5px] text-[#52524E]">
                        {venture.tag}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[13.5px] leading-[1.7] text-[#8E8E8A]">
              project in stealth
            </p>
          )}
        </section>

        {/* Minimalist Index */}
        <nav aria-label="Personal index" className="space-y-4">
          {SECTIONS.map(({ key, label, content }) => {
            const isOpen = openSection === key;
            return (
              <div key={key}>
                <button
                  type="button"
                  onClick={() => toggle(key)}
                  aria-expanded={isOpen}
                  className="group w-full text-left py-0.5 cursor-pointer"
                >
                  <span
                    className={`block text-[15px] tracking-[-0.01em] transition-colors duration-200 ${
                      isOpen
                        ? "text-[#F5F5F4]"
                        : "text-[#787874] group-hover:text-[#F5F5F4]"
                    }`}
                  >
                    {label}
                  </span>
                  <UnderlineGlow active={isOpen} />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 mt-2.5 mb-2"
                      : "grid-rows-[0fr] opacity-0 mt-0 mb-0"
                  }`}
                >
                  <div className="overflow-hidden">{content}</div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Hairline Divider & Socials */}
        <footer className="border-t border-white/[0.08] mt-10 pt-5 flex items-center gap-5">
          {SOCIALS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="font-mono text-[12.5px] text-[#5A5A56] hover:text-[#F5F5F4] transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </footer>
      </div>
    </main>
  );
}
