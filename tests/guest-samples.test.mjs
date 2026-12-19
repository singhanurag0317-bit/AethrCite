import assert from "node:assert/strict";
import test from "node:test";
import { guestSamples } from "../src/lib/guest-samples.mjs";
import { checkKeywords } from "../src/lib/keyword-check.mjs";

test("the built-in public examples show contrasting and reproducible coverage", () => {
  assert.deepEqual(
    guestSamples.map(({ id, source }) => ({ id, ...checkKeywords(source) })),
    [
      { id: "arrow", keywords: [], total: 8, score: 0 },
      { id: "function", keywords: ["function", "const", "if", "return"], total: 8, score: 50 },
    ],
  );
});
