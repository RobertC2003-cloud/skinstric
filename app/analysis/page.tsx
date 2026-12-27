"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import DiamondButton from "@/components/DiamondButton";
import {
  CATEGORIES,
  loadAnalysis,
  sortScores,
  titleCase,
  toPercent,
  type AnalysisData,
  type Category,
} from "@/lib/analysis";

const AnalysisPage = () => {
  const [ready, setReady] = useState(false);
  const [data, setData] = useState<AnalysisData | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [active, setActive] = useState<Category>("race");
  const [picked, setPicked] = useState<Partial<Record<Category, string>>>({});

  useEffect(() => {
    setData(loadAnalysis());
    setImage(sessionStorage.getItem("skinstric-image"));
    setReady(true);
  }, []);

  if (!ready) return null;

  if (!data) {
    return (
      <main className="flex min-h-screen flex-col">
        <Header section="ANALYSIS" />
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

  return (
    <main className="flex min-h-screen flex-col">
      <Header section="ANALYSIS" />

      <div className="px-6 pt-8 md:px-12">
        <p className="text-xs font-semibold uppercase">A.I. Analysis</p>
        <h1 className="mt-2 text-4xl font-light tracking-tighter md:text-6xl">
          Demographics
        </h1>
        <p className="mt-2 text-xs uppercase text-gray-500">
          Predicted race &amp; age. Wrong? Click the right one.
        </p>
      </div>

      <div className="grid flex-1 gap-6 px-6 py-8 md:grid-cols-[260px_1fr] md:px-12">
        {/* sidebar */}
        <aside className="flex flex-col gap-3">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`border p-4 text-left transition ${
                active === category
                  ? "border-[#1a1b1c] bg-[#1a1b1c] text-white"
                  : "border-gray-300 bg-gray-100 hover:bg-gray-200"
              }`}
            >
              <span className="block text-sm font-semibold uppercase">
                {titleCase(current(category))}
              </span>
              <span className="block text-xs uppercase opacity-70">{category}</span>
            </button>
          ))}

          {image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt="Your photo"
              className="mt-2 h-40 w-40 border border-gray-300 object-cover"
            />
          )}
        </aside>

        {/* ranked list */}
        <section className="border border-gray-300 p-6">
          <p className="text-xs uppercase text-gray-500">{active}</p>
          <p className="mt-1 text-3xl font-light tracking-tighter md:text-5xl">
            {titleCase(selected)}{" "}
            <span className="text-gray-500">{toPercent(data[active][selected])}</span>
          </p>

          <ul className="mt-6 divide-y divide-gray-200">
            {rows.map(([label, score]) => (
              <li key={label}>
                <button
                  onClick={() => setPicked((prev) => ({ ...prev, [active]: label }))}
                  className={`flex w-full items-center justify-between px-4 py-3 text-sm uppercase transition ${
                    label === selected
                      ? "bg-[#1a1b1c] text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <span>{titleCase(label)}</span>
                  <span>{toPercent(score)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="px-6 pb-10 md:px-12">
        <DiamondButton href="/select" label="BACK" direction="left" />
      </div>
    </main>
  );
};

export default AnalysisPage;