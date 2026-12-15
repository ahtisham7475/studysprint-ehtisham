import { describe, it, expect } from "vitest";
import { isUuid } from "./validate";

describe("isUuid", () => {
  it("accepts a valid UUID", () => {
    expect(isUuid("68427cdd-c350-4a96-a825-e445faa3fe6a")).toBe(true);
  });

  it("accepts an upper-case UUID", () => {
    expect(isUuid("68427CDD-C350-4A96-A825-E445FAA3FE6A")).toBe(true);
  });

  it("rejects text that is not a UUID", () => {
    expect(isUuid("not-a-uuid")).toBe(false);
    expect(isUuid("")).toBe(false);
    expect(isUuid("68427cdd-c350-4a96-a825-e445faa3fe6")).toBe(false);
  });

  it("rejects non-string input", () => {
    expect(isUuid(undefined)).toBe(false);
    expect(isUuid(null)).toBe(false);
    expect(isUuid(123)).toBe(false);
  });
});
