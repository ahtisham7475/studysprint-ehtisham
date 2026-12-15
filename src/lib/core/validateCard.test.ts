import { describe, it, expect } from "vitest";
import { validateCard } from "./validate";

const ok = (front: string, back: string) => ({ ok: true, value: { front, back } });

describe("validateCard", () => {
  it("accepts a valid card and trims both sides", () => {
    expect(validateCard({ front: "  Hola ", back: " Hello  " })).toEqual(ok("Hola", "Hello"));
  });

  it("rejects an empty front with 'Front is required'", () => {
    expect(validateCard({ front: "", back: "Hello" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects an empty back with 'Back is required'", () => {
    expect(validateCard({ front: "Hola", back: "" })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("rejects whitespace-only front and back", () => {
    expect(validateCard({ front: "   ", back: "\t\n" })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("rejects a front of 201 characters", () => {
    expect(validateCard({ front: "a".repeat(201), back: "Hello" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("rejects a back of 201 characters", () => {
    expect(validateCard({ front: "Hola", back: "a".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it("accepts a front and back of exactly 200 characters", () => {
    const text = "a".repeat(200);
    expect(validateCard({ front: text, back: text })).toEqual(ok(text, text));
  });

  it("counts the trimmed length, not the raw length", () => {
    const text = "a".repeat(200);
    expect(validateCard({ front: ` ${text} `, back: "Hello" })).toEqual(ok(text, "Hello"));
  });

  it("reports both errors at once when both sides are invalid", () => {
    expect(validateCard({ front: "", back: "a".repeat(201) })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back must be 200 characters or fewer" },
    });
  });

  it("treats missing or non-string fields as empty", () => {
    expect(validateCard({ front: null, back: undefined })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
    expect(validateCard({ front: new File(["x"], "x.txt"), back: "Hello" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });
});
