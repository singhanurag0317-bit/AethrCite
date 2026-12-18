import assert from "node:assert/strict";
import test from "node:test";
import { checkKeywords } from "../src/lib/keyword-check.mjs";

test("reports only matched sample words, not identifier substrings", () => {
    assert.deepEqual(checkKeywords("const costume = 1; if (costume) return returning; unclassified"), {
        keywords: ["const", "if", "return"], total: 8, score: 38,
    });
});

test("repeated input and repeated keywords produce the same coverage", () => {
    const input = "CLASS class Class";
    const first = checkKeywords(input);
    assert.deepEqual(first, { keywords: ["class"], total: 8, score: 13 });
    assert.deepEqual(checkKeywords(input), first);
});

test("a sample without whole keywords yields zero coverage", () => {
    assert.deepEqual(checkKeywords("construct iffy function_call"), { keywords: [], total: 8, score: 0 });
});

test("all eight sample words yield 100% keyword coverage", () => {
    assert.equal(checkKeywords("function const let var if else return class").score, 100);
});
