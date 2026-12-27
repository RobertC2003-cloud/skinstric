"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import DiamondButton from "@/components/DiamondButton";
import { submitPhaseOne } from "@/lib/api";

// letters (any language), spaces, hyphens, apostrophes. No numbers.
const VALID = /^[\p{L}][\p{L}\s'-]*$/u;

type Step = "name" | "location" | "sending" | "done";

const Testing = () => {
  const router = useRouter();
  const [step, setStep] = useState<Step>("name");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");

  const value = step === "name" ? name : location;
  const setValue = step === "name" ? setName : setLocation;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();

    if (!VALID.test(trimmed)) {
      setError("Please use letters only, no numbers or symbols.");
      return;
    }
    setError("");

    if (step === "name") {
      setName(trimmed);
      setStep("location");
      return;
    }

    setLocation(trimmed);
    setStep("sending");
    try {
      await submitPhaseOne(name, trimmed);
      localStorage.setItem("skinstric-user", JSON.stringify({ name, location: trimmed }));
      setStep("done");
    } catch {
      setError("Something went wrong. Please try again.");
      setStep("location");
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <Header />
      <p className="px-6 pt-8 text-xs font-semibold uppercase md:px-12">
        To start analysis
      </p>

      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2">
        {[
          { size: "h-[420px] w-[420px] md:h-[600px] md:w-[600px]", anim: "animate-[spin_60s_linear_infinite]", op: "opacity-40" },
          { size: "h-[460px] w-[460px] md:h-[680px] md:w-[680px]", anim: "animate-[spin_90s_linear_infinite_reverse]", op: "opacity-25" },
          { size: "h-[500px] w-[500px] md:h-[760px] md:w-[760px]", anim: "animate-[spin_120s_linear_infinite]", op: "opacity-15" },
        ].map((s, i) => (
          <div
            key={i}
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border border-dotted border-gray-700 ${s.size} ${s.anim} ${s.op}`}
          />
        ))}
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6">
        {step === "sending" && <p className="text-2xl tracking-tight">Processing submission...</p>}

        {step === "done" && (
          <div className="text-center">
            <p className="text-3xl font-light">Thank you!</p>
            <p className="mt-2 text-sm text-gray-500">Proceed for the next step</p>
          </div>
        )}

        {(step === "name" || step === "location") && (
          <form onSubmit={handleSubmit} className="text-center">
            <label htmlFor="field" className="block text-sm tracking-widest text-gray-400">
              CLICK TO TYPE
            </label>
            <input
              id="field"
              key={step}
              autoFocus
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={step === "name" ? "Introduce Yourself" : "Where are you from?"}
              className="w-full max-w-2xl border-b border-black bg-transparent text-center text-4xl font-light tracking-tighter outline-none placeholder:text-gray-400 md:text-7xl"
            />
            {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}
            <button type="submit" className="sr-only">Submit</button>
          </form>
        )}
      </div>

      <div className="flex items-end justify-between px-6 pb-10 md:px-12">
        <DiamondButton href="/" label="BACK" direction="left" />
        {step === "done" && (
          <button onClick={() => router.push("/result")} className="flex items-center gap-4 text-sm">
            PROCEED
          </button>
        )}
      </div>
    </main>
  );
};

export default Testing;