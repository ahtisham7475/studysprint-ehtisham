import { describe, it, expect } from "vitest";
import { nextBox, orderCards, type StudyCard } from "./leitner";

const card = (id: string, box: number, created_at: string | null = "2026-01-01T00:00:00Z"): StudyCard => ({
  id,
  front: `front ${id}`,
  back: `back ${id}`,
  box,
  created_at,
});

describe("nextBox", () => {
  it("moves a card in box 2 answered correctly up to box 3", () => {
    expect(nextBox(2, true)).toBe(3);
  });

  it("moves a correct answer up one box from every box 1 to 4", () => {
    expect([1, 2, 3, 4].map((box) => nextBox(box, true))).toEqual([2, 3, 4, 5]);
  });

  it("keeps a card in box 5 answered correctly in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it("sends a card in box 4 answered wrong back to box 1", () => {
    expect(nextBox(4, false)).toBe(1);
  });

  it("sends a wrong answer back to box 1 from every box", () => {
    expect([1, 2, 3, 4, 5].map((box) => nextBox(box, false))).toEqual([1, 1, 1, 1, 1]);
  });
});

describe("orderCards", () => {
  it("shows the box 1 card first when given cards in boxes 3, 1, 2", () => {
    const ordered = orderCards([card("a", 3), card("b", 1), card("c", 2)]);
    expect(ordered[0].id).toBe("b");
    expect(ordered.map((c) => c.box)).toEqual([1, 2, 3]);
  });

  it("orders cards in the same box by created_at, oldest first", () => {
    const ordered = orderCards([
      card("late", 2, "2026-03-01T00:00:00Z"),
      card("early", 2, "2026-01-01T00:00:00Z"),
      card("mid", 2, "2026-02-01T00:00:00Z"),
    ]);
    expect(ordered.map((c) => c.id)).toEqual(["early", "mid", "late"]);
  });

  it("puts lower boxes first even when a higher-box card is older", () => {
    const ordered = orderCards([
      card("old-box5", 5, "2025-01-01T00:00:00Z"),
      card("new-box1", 1, "2026-06-01T00:00:00Z"),
    ]);
    expect(ordered.map((c) => c.id)).toEqual(["new-box1", "old-box5"]);
  });

  it("does not mutate the input array", () => {
    const input = [card("a", 3), card("b", 1)];
    const copy = [...input];
    orderCards(input);
    expect(input).toEqual(copy);
  });

  it("returns an empty list for an empty deck", () => {
    expect(orderCards([])).toEqual([]);
  });

  it("keeps the original order for cards with the same box and created_at", () => {
    const ordered = orderCards([card("first", 1), card("second", 1), card("third", 1)]);
    expect(ordered.map((c) => c.id)).toEqual(["first", "second", "third"]);
  });

  it("places a card with no created_at after dated cards in the same box", () => {
    const ordered = orderCards([card("undated", 1, null), card("dated", 1, "2026-01-01T00:00:00Z")]);
    expect(ordered.map((c) => c.id)).toEqual(["dated", "undated"]);
  });
});
