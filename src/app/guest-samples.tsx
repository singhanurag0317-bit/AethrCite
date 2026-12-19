import { guestSamples } from "@/lib/guest-samples.mjs";
import { checkKeywords } from "@/lib/keyword-check.mjs";

export function GuestSamples() {
  return (
    <section id="try-samples" aria-labelledby="sample-heading" className="scroll-mt-20 py-14 md:py-20">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium text-indigo-300">No sign-in required</p>
          <h2 id="sample-heading" className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl">
            Try sample code
          </h2>
          <p className="text-zinc-300">
            Open each result to compare two built-in JavaScript examples.
            The percentage measures keyword coverage only. It does not detect plagiarism or AI-generated code.
          </p>
        </div>
        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
          {guestSamples.map((sample, index) => {
            const result = checkKeywords(sample.source);
            return (
              <article key={sample.id} className="min-w-0 rounded-2xl border border-white/10 bg-zinc-900/60 p-5 md:p-6" aria-labelledby={`sample-${sample.id}`}>
                <p className="mb-2 text-xs font-medium uppercase tracking-widest text-zinc-400">Sample {index + 1}</p>
                <h3 id={`sample-${sample.id}`} className="mb-4 text-xl font-semibold">{sample.title}</h3>
                <pre className="mb-4 min-h-24 whitespace-pre-wrap break-words rounded-lg bg-black/40 p-4 text-sm text-zinc-200">
                  <code>{sample.source}</code>
                </pre>
                <details className="rounded-lg border border-white/10 bg-zinc-950/50">
                  <summary className="cursor-pointer rounded-lg px-4 py-3 font-medium text-indigo-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300">
                    Show keyword result
                  </summary>
                  <div className="border-t border-white/10 px-4 py-3">
                    <p className="text-lg font-semibold">{result.score}% keyword coverage</p>
                    <p className="mt-1 text-sm text-zinc-300">{result.keywords.length} of {result.total} example keywords found.</p>
                    <p className="mt-2 text-sm text-zinc-300">Matched: {result.keywords.join(", ") || "none"}.</p>
                  </div>
                </details>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
