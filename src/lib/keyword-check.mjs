const SAMPLE_KEYWORDS = ["function", "const", "let", "var", "if", "else", "return", "class"];

/** Count the distinct sample words in text; this is not a source-code parser. @param {string} source */
export function checkKeywords(source) {
    const keywords = SAMPLE_KEYWORDS.filter((word) => new RegExp(`\\b${word}\\b`, "i").test(source));
    const total = SAMPLE_KEYWORDS.length;
    return { keywords, total, score: Math.round((keywords.length / total) * 100) };
}
