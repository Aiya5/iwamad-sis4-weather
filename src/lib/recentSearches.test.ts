import { describe, it, expect } from "vitest";
import { addRecent, removeRecent } from "./recentSearches";

describe("recentSearches", () => {
  it("adds to the top", () => { expect(addRecent(["London"], "Paris")).toEqual(["Paris", "London"]); });
  it("ignores case duplicates", () => { expect(addRecent(["London"], "london")).toEqual(["london"]); });
  it("max 5 items", () => { expect(addRecent(["1", "2", "3", "4", "5"], "6")).toEqual(["6", "1", "2", "3", "4"]); });
  it("removes by city", () => { expect(removeRecent(["London", "Paris"], "london")).toEqual(["Paris"]); });
});
