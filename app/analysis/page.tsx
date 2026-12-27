"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import DiamondButton from "@/components/DiamondButton";
import {
  CATEGORIES,
  CATEGORY_LABEL,
  loadAnalysis,
  rowLabel,
  sidebarLabel,
  sortScores,
  toWholePercent,
  type AnalysisData,
  type Category,
} from "@/lib/analysis";

const RADIUS = 48;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const AnalysisPage = () => {
  const [ready, setReady] = useState(false);
  const [data, setData] = useState<AnalysisData | null>(null);
  const [active, setActive] = useState<Category>("race");
  const [picked, setPicked] = useState<Partial<Record<Category, string>>>({});

  useEffect(() => {
    setData(loadAnalysis());
    setReady(true);
  }, []);

  if (!ready) return null;

  if (!data) {
    return (
      <main className="flex min-h-screen flex-col">
        <Header />
        <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
          <p className="text-2xl font-light">No analysis found.</p>
          <Link href="/result" className="border border-black px-6 py-3 text-sm">
            UPLOAD A PHOTO
          </Link>
        </div>
      </main>
    );
  }

  // the user's correction if they made one, otherwise the AI's top guess
  const current = (category: Category) =>
    picked[category] ?? sortScores(data[category])[0][0];

  const rows = sortScores(data[active]);
  const selected = current(active);
  const score = data[active][selected];
  const percent = toWholePercent(score);

  return (
    <main className="flex min-h-screen flex-col">
      <Header />

      <div className="px-6 pt-10 md:px-14">
        <p className="text-sm font-semibold uppercase">A.I. Analysis</p>
        <h1 className="text-5xl font-normal uppercase leading-none tracking-tighter sm:text-7xl md:text-[110px]">
          Demographics
        </h1>
        <p className="mt-3 text-sm uppercase">Predicted race &amp; age</p>
      </div>

      <div className="grid gap-4 px-6 py-10 md:grid-cols-[200px_1fr_380px] md:px-14 lg:grid-cols-[250px_1fr_520px]">
        {/* left: one box per category */}
        <aside className="flex flex-row gap-3 md:flex-col">
          {CATEGORIES.map((category) => {
            const isActive = active === category;
            return (
              <button
                key={category}
                onClick={() => setActive(category)}
                className={`flex flex-1 flex-col justify-between gap-6 p-4 text-left text-sm font-semibold md:min-h-[140px] md:flex-none md:p-5 md:text-lg ${
                  isActive
                    ? "bg-[#1a1b1c] text-white"
                    : "border-t border-[#1a1b1c] bg-gray-100 hover:bg-gray-200"
                }`}
              >
                <span>{sidebarLabel(category, current(category))}</span>
                <span>{CATEGORY_LABEL[category]}</span>
              </button>
            );
          })}
        </aside>

        {/* middle: big value and progress ring */}
        <section className="relative min-h-[340px] border-t border-[#1a1b1c] bg-gray-100 p-6 md:min-h-[560px]">
          <h2 className="text-4xl font-light tracking-tighter md:text-6xl">
            {rowLabel(active, selected)}
          </h2>

          <div className="absolute bottom-6 right-6 h-[220px] w-[220px] md:h-[360px] md:w-[360px] lg:h-[420px] lg:w-[420px]">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="#d4d4d4" strokeWidth="1.2" />
              <circle
                cx="50"
                cy="50"
                r={RADIUS}
                fill="none"
                stroke="#1a1b1c"
                strokeWidth="1.2"
                strokeDasharray={`${score * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-5xl font-light tracking-tighter md:text-7xl">
              {percent}%
            </div>
          </div>
        </section>

        {/* right: ranked list */}
        <section className="border-t border-[#1a1b1c] bg-gray-100">
          <div className="flex items-center justify-between px-4 py-5 text-sm uppercase md:text-base">
            <span>{CATEGORY_LABEL[active]}</span>
            <span>A.I. Confidence</span>
          </div>
          <ul>
            {rows.map(([label, value]) => {
              const isSelected = label === selected;
              return (
                <li key={label}>
                  <button
                    onClick={() => setPicked((prev) => ({ ...prev, [active]: label }))}
                    className={`flex w-full items-center gap-4 px-4 py-5 text-left text-base md:text-lg ${
                      isSelected ? "bg-[#1a1b1c] text-white" : "hover:bg-gray-200"
                    }`}
                  >
                    <span
                      className={`h-2.5 w-2.5 rotate-45 border ${
                        isSelected ? "border-white bg-white" : "border-[#1a1b1c]"
                      }`}
                    />
                    <span className="flex-1">{rowLabel(active, label)}</span>
                    <span>{toWholePercent(value)}%</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <div className="flex items-center justify-between gap-4 px-6 pb-10 md:px-14">
        <DiamondButton href="/select" label="BACK" direction="left" />
        <p className="hidden text-center text-sm text-gray-400 sm:block">
          If A.I. estimate is wrong, select the correct one.
        </p>
        <DiamondButton href="/" label="HOME" direction="right" />
      </div>
    </main>
  );
};

export default AnalysisPage;