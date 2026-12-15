export type ValidationResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

export function validateDeckName(input: unknown): ValidationResult {
  const value = typeof input === "string" ? input.trim() : "";
  if (value.length === 0) return { ok: false, error: "Name is required" };
  if (value.length > 80) {
    return { ok: false, error: "Name must be 80 characters or fewer" };
  }
  return { ok: true, value };
}
