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

export type CardErrors = { front?: string; back?: string };
export type CardValidation =
  | { ok: true; value: { front: string; back: string } }
  | { ok: false; errors: CardErrors };

const CARD_MAX = 200;

function checkSide(label: "Front" | "Back", input: unknown): { value: string; error?: string } {
  const value = typeof input === "string" ? input.trim() : "";
  if (value.length === 0) return { value, error: `${label} is required` };
  if (value.length > CARD_MAX) {
    return { value, error: `${label} must be ${CARD_MAX} characters or fewer` };
  }
  return { value };
}

export function validateCard(input: { front: unknown; back: unknown }): CardValidation {
  const front = checkSide("Front", input.front);
  const back = checkSide("Back", input.back);
  if (front.error || back.error) {
    const errors: CardErrors = {};
    if (front.error) errors.front = front.error;
    if (back.error) errors.back = back.error;
    return { ok: false, errors };
  }
  return { ok: true, value: { front: front.value, back: back.value } };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(input: unknown): input is string {
  return typeof input === "string" && UUID.test(input);
}
