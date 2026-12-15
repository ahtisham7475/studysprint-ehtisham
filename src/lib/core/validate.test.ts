import { describe, it, expect } from "vitest";
import { validateDeckName } from "./validate";

describe("validateDeckName", () => {
  it("rejects an empty name", () => {
    expect(validateDeckName("")).toEqual({ ok: false, error: "Name is required" });
  });

  it("accepts a valid name and trims surrounding whitespace", () => {
    expect(validateDeckName("  Spanish verbs  ")).toEqual({ ok: true, value: "Spanish verbs" });
  });

  it("rejects a whitespace-only name", () => {
    expect(validateDeckName("   \t ")).toEqual({ ok: false, error: "Name is required" });
  });

  it("rejects a name of 81 characters", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      error: "Name must be 80 characters or fewer",
    });
  });

  it("accepts a name of exactly 80 characters", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });

  it("counts the trimmed length, not the raw length", () => {
    const name = "a".repeat(80);
    expect(validateDeckName("  " + name + "  ")).toEqual({ ok: true, value: name });
  });

  it("rejects non-string input such as a missing field or a file", () => {
    const required = { ok: false, error: "Name is required" };
    expect(validateDeckName(null)).toEqual(required);
    expect(validateDeckName(undefined)).toEqual(required);
    expect(validateDeckName(new File(["x"], "x.txt"))).toEqual(required);
  });
});
