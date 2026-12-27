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