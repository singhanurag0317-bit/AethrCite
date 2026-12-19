// Fixed samples only. The public walkthrough does not accept user input.
export const guestSamples = [
  {
    id: "arrow",
    title: "Arrow expression",
    source: "[1, 2, 3].map((value) => value * 2);",
  },
  {
    id: "function",
    title: "Named function",
    source: "function double(value) {\n  const result = value * 2;\n  if (Number.isFinite(result)) return result;\n}",
  },
];
