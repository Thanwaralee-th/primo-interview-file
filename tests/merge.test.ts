import { merge } from "../src/merge"; // path ต้องตรงกับ merge.ts ของคุณ

describe("merge function", () => {
  it("should merge three collections correctly", () => {
    const c1 = [1, 3, 5];
    const c2 = [6, 4, 2]; // descending
    const c3 = [7, 8];

    const result = merge(c1, c2, c3);
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
});
