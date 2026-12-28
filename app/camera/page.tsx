"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TbAperture, TbCamera } from "react-icons/tb";
import Header from "@/components/Header";
import DiamondButton from "@/components/DiamondButton";
import { submitPhaseTwo } from "@/lib/api";

type Status = "starting" | "ready" | "denied" | "error";

const MAX_SIZE = 1024;

const Tips = ({ light = false }: { light?: boolean }) => (
  <div
    className={`text-center text-xs uppercase md:text-sm ${
      light ? "text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.6)]" : "text-[#1a1b1c]"
    }`}
  >
    <p>To get better results make sure to have</p>
    <ul className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-2">
      {["Neutral expression", "Frontal pose", "Adequate lighting"].map((tip) => (
        <li key={tip} className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rotate-45 border border-current" />
          {tip}
        </li>
      ))}
    </ul>
  </div>
);

const CameraPage = () => {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<Status>("starting");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  // start the camera, and always switch it off when leaving the page
  useEffect(() => {
    let cancelled = false;
    let stream: MediaStream | null = null;

    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("error");
      return;
    }

    navigator.mediaDevices
      .getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      })
      .then((s) => {
        if (cancelled) {
          s.getTracks().forEach((t) => t.stop());
          return;
        }
        stream = s;
        if (videoRef.current) videoRef.current.srcObject = s;
        setStatus("ready");
      })
      .catch((err: DOMException) => {
        if (cancelled) return;
        setStatus(err.name === "NotAllowedError" ? "denied" : "error");
      });

    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const takePicture = async () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || sending) return;

    setSending(true);
    setError("");

    try {
      const scale = Math.min(1, MAX_SIZE / Math.max(video.videoWidth, video.videoHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(video.videoWidth * scale);
      canvas.height = Math.round(video.videoHeight * scale);

      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Your browser couldn't capture the picture.");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
      const result = await submitPhaseTwo(dataUrl);

      sessionStorage.setItem("skinstric-image", dataUrl);
      sessionStorage.setItem("skinstric-analysis", JSON.stringify(result.data ?? result));
      router.push("/select");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setSending(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col">
      <Header />

      <div className="relative min-h-[480px] flex-1">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`absolute inset-0 h-full w-full -scale-x-100 object-cover ${
            status === "ready" ? "" : "invisible"
          }`}
        />

        {/* setting up */}
        {status === "starting" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-10 bg-white px-4">
            <div className="relative h-[280px] w-[280px] md:h-[400px] md:w-[400px]">
              <div className="absolute inset-[14%] rotate-45 border border-dotted border-gray-500 opacity-60" />
              <div className="absolute inset-[17%] rotate-45 border border-dotted border-gray-500 opacity-40" />
              <div className="absolute inset-[20%] rotate-45 border border-dotted border-gray-500 opacity-20" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-gray-400">
                <TbAperture className="h-24 w-24 md:h-32 md:w-32" strokeWidth={1.2} />
                <p className="text-sm font-semibold tracking-wide">SETTING UP CAMERA ...</p>
              </div>
            </div>
            <Tips />
          </div>
        )}

        {/* blocked or unavailable */}
        {(status === "denied" || status === "error") && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-white px-6 text-center">
            <p className="text-2xl font-light tracking-tight md:text-4xl">
              {status === "denied" ? "Camera access was blocked." : "We couldn't start a camera."}
            </p>
            <p className="max-w-md text-sm text-gray-500">
              {status === "denied"
                ? "Allow the camera using the icon in your browser's address bar, then reload. Or go back and upload a photo instead."
                : "Check that a camera is connected and not used by another app, or go back and upload a photo instead."}
            </p>
            <Link href="/result" className="border border-[#1a1b1c] px-6 py-3 text-sm">
              UPLOAD A PHOTO INSTEAD
            </Link>
          </div>
        )}

        {/* camera ready */}
        {status === "ready" && (
          <>
            <button
              onClick={takePicture}
              disabled={sending}
              aria-label="Take picture"
              className="absolute right-6 top-1/2 flex -translate-y-1/2 items-center gap-4 text-sm font-semibold uppercase text-white disabled:opacity-50 md:right-12"
            >
              <span className="hidden sm:inline">Take picture</span>
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white md:h-20 md:w-20">
                <TbCamera className="h-8 w-8 md:h-10 md:w-10" strokeWidth={1.2} />
              </span>
            </button>

            <div className="absolute inset-x-0 bottom-24 px-4">
              <Tips light />
            </div>

            <Link
              href="/result"
              className="absolute bottom-8 left-6 flex items-center gap-4 text-sm text-white md:left-12"
            >
              <span className="relative flex h-12 w-12 items-center justify-center">
                <span className="absolute h-8 w-8 rotate-45 border border-white" />
                <span
                  className="relative h-2.5 w-2.5 bg-white"
                  style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
                />
              </span>
              BACK
            </Link>

            {sending && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-sm tracking-widest text-white">
                ANALYZING IMAGE...
              </div>
            )}
            {error && (
              <p
                role="alert"
                className="absolute inset-x-6 top-4 bg-white px-4 py-3 text-center text-sm text-red-600"
              >
                {error}
              </p>
            )}
          </>
        )}
      </div>

      {status !== "ready" && (
        <div className="px-6 py-6 md:px-12">
          <DiamondButton href="/result" label="BACK" direction="left" />
        </div>
      )}
    </main>
  );
};

export default CameraPage;