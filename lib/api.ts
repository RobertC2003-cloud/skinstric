const BASE = "https://us-central1-api-skinstric-ai.cloudfunctions.net";

export const submitPhaseOne = async (name: string, location: string) => {
  const res = await fetch(`${BASE}/skinstricPhaseOne`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, location }),
  });
  if (!res.ok) throw new Error("Request failed");
  return res.json();
};

export const submitPhaseTwo = async (dataUrl: string) => {
  const raw = dataUrl.split(",")[1];

  // try plain base64 first, then the full data URL as a fallback
  for (const image of [raw, dataUrl]) {
    const res = await fetch(`${BASE}/skinstricPhaseTwo`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image }),
    });
    if (res.ok) return res.json();
  }

  throw new Error(
    "We couldn't analyze that photo. Try a clear, front-facing photo with good lighting."
  );
};