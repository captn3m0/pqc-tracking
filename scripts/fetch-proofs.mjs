// Downloads the generated proofs from the pqc-data repo for the build to embed.
import { mkdirSync, writeFileSync } from "node:fs";

const url = process.env.PROOFS_URL || "https://raw.githubusercontent.com/captn3m0/pqc-data/main/proofs/index.json";
let proofs = {};
try {
  const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const body = await res.json();
  if (body && typeof body === "object" && !Array.isArray(body)) proofs = body;
  console.log(`proofs: ${Object.keys(proofs).length} loaded`);
} catch (err) {
  console.warn(`proofs: not loaded (${err.message}); pages will show them as pending`);
}
mkdirSync("_data", { recursive: true });
writeFileSync("_data/proofs.json", JSON.stringify(proofs));
