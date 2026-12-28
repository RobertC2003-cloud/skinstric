"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { TbAperture, TbPhoto } from "react-icons/tb";
import Header from "@/components/Header";
import DiamondButton from "@/components/DiamondButton";
import RotatingSquares from "@/components/RotatingSquares";
import { fileToJpegDataUrl } from "@/lib/image";
import { submitPhaseTwo } from "@/lib/api";

const Result = () => {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [askCamera, setAskCamera] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // lets the same file be picked again
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const dataUrl = await fileToJpegDataUrl(file);
      setPreview(dataUrl);
      const result = await submitPhaseTwo(dataUrl);
      sessionStorage.setItem("skinstric-image", dataUrl);
      sessionStorage.setItem("skinstric-analysis", JSON.stringify(result.data ?? result));
      router.push("/select");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <Header />
      <p className="px-6 pt-8 text-xs font-semibold uppercase md:px-12">
        To start analysis
      </p>

      {/* preview box */}
      <div className="px-6 pt-6 md:absolute md:right-12 md:top-28 md:px-0 md:pt-0">
        <p className="mb-2 text-sm">Preview</p>
        <div className="h-32 w-32 overflow-hidden border border-gray-300 md:h-52 md:w-52">
          {preview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="Your uploaded photo" className="h-full w-full object-cover" />
          )}
        </div>
      </div>

      <div className="grid flex-1 items-center gap-8 py-8 md:grid-cols-2">
        {/* camera option */}
        <div className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center md:h-[400px] md:w-[400px]">
          <RotatingSquares />
          <button
            onClick={() => setAskCamera(true)}
            aria-label="Scan your face with the camera"
            className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full border border-gray-400 bg-white text-[#1a1b1c] transition hover:scale-105 md:h-44 md:w-44"
          >
            <TbAperture className="h-24 w-24 md:h-32 md:w-32" strokeWidth={1.2} />
          </button>
          <div className="absolute left-[72%] top-[22%] z-10 hidden text-sm leading-7 md:block">
            ALLOW A.I.
            <br />
            TO SCAN YOUR FACE
          </div>

          {askCamera && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Camera permission"
              className="fixed inset-x-4 bottom-10 z-30 bg-[#1a1b1c] text-white md:absolute md:inset-x-auto md:bottom-auto md:left-[95%] md:top-[38%] md:w-[520px]"
            >
              <p className="px-6 pb-12 pt-6 text-lg font-semibold uppercase md:text-xl">
                Allow A.I. to access your camera
              </p>
              <div className="flex justify-end gap-8 border-t border-gray-600 px-6 py-3 text-sm uppercase">
                <button onClick={() => setAskCamera(false)} className="text-gray-400">
                  Deny
                </button>
                <button onClick={() => router.push("/camera")} className="font-semibold">
                  Allow
                </button>
              </div>
            </div>
          )}
        </div>

        {/* gallery option */}
        <div className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center md:h-[400px] md:w-[400px]">
          <RotatingSquares />
          <button
            onClick={() => inputRef.current?.click()}
            disabled={loading}
            aria-label="Upload a photo from your gallery"
            className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full border border-gray-400 bg-white text-[#1a1b1c] transition hover:scale-105 disabled:opacity-50 md:h-44 md:w-44"
          >
            <TbPhoto className="h-24 w-24 md:h-32 md:w-32" strokeWidth={1.2} />
          </button>
          <div className="absolute right-[55%] top-[72%] z-10 hidden text-right text-sm leading-7 md:block">
            ALLOW A.I.
            <br />
            ACCESS GALLERY
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFile}
          />
        </div>
      </div>

      <div className="px-6 pb-4 text-center md:px-12" aria-live="polite">
        {loading && <p className="text-sm tracking-widest">PREPARING YOUR ANALYSIS...</p>}
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      </div>

      <div className="px-6 pb-10 md:px-12">
        <DiamondButton href="/testing" label="BACK" direction="left" />
      </div>
    </main>
  );
};

export default Result;