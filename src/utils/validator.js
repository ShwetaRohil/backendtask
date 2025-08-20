export function isValidCity(name) {
  if (!name || typeof name !== "string") return false;

  const clean = name.trim();
  if (!clean) return false;

  // Reject obvious non-city strings
  const invalid = ["N/A", "Unknown", "Test", "None"];
  if (invalid.includes(clean)) return false;

  // Reject if contains a hyphen
  if (clean.includes("-")) return false;

  // Allow only alphabets and spaces
  return /^[a-zA-Z\s]+$/.test(clean);
}
