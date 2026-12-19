"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Search, Lock } from "lucide-react";
import { GuestSamples } from "./guest-samples";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-white selection:bg-white/20">

      {/* Refined Navigation */}
      <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-zinc-950/80 backdrop-blur-md supports-[backdrop-filter]:bg-zinc-950/50">
        <div className="container mx-auto flex h-14 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">AethrCite</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/login">
              <Button size="sm" variant="ghost" className="text-zinc-400 hover:text-white">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="bg-white text-zinc-950 hover:bg-zinc-200">
                Sign Up
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">

        {/* Hero Section */}
        <section className="relative pt-24 pb-16 md:pt-36 md:pb-20 overflow-hidden">
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

          <div className="container relative z-10 mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h1 className="mx-auto max-w-4xl text-5xl font-semibold tracking-tighter text-white md:text-7xl lg:text-8xl mb-6">
                Code analysis <span className="text-zinc-500">demo.</span>
              </h1>

              <p className="mx-auto max-w-xl text-lg text-zinc-400 md:text-xl leading-relaxed mb-10">
                Explore a browser-based prototype with a simple keyword check. It does not detect plagiarism or AI-generated code.
              </p>

              <a
                href="#try-samples"
                className="inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-6 text-base font-medium text-zinc-950 transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Try sample code
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </section>


        <GuestSamples />

        {/* Bento Grid Features */}
        <section id="features" className="py-16 md:py-24 mb-8">
          <div className="container mx-auto px-6">
            <div className="mb-16 md:text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-4">What the prototype does</h2>
              <p className="text-zinc-400">The dashboard adds browser-local history for checks you run yourself.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2 h-auto md:h-[480px]">
              {/* Large Feature */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 p-6 md:p-10 flex flex-col justify-between group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="h-12 w-12 rounded-xl bg-surface-100 border border-white/10 flex items-center justify-center mb-6">
                    <Search className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-3">Keyword check</h3>
                  <p className="text-zinc-400 max-w-md">See which of eight example programming keywords appear as whole words in your text. There is no code parser or comparison against other submissions.</p>
                </div>

                {/* Visual Abstract Representation */}
                <div className="mt-8 relative h-48 w-full rounded-xl border border-white/5 bg-black/40 p-4 font-mono text-xs text-zinc-500 overflow-hidden">
                  <div className="absolute top-0 right-0 p-2">
                    <div className="flex gap-1">
                      <div className="h-2 w-2 rounded-full bg-red-500/50" />
                      <div className="h-2 w-2 rounded-full bg-yellow-500/50" />
                      <div className="h-2 w-2 rounded-full bg-green-500/50" />
                    </div>
                  </div>
                  <p><span className="text-pink-400">function</span> <span className="text-blue-400">analyze</span>(code) {'{'}</p>
                  <p className="pl-4">const <span className="text-yellow-200">keywords</span> = findKeywords(code);</p>
                  <p className="pl-4">if (keywords.length &gt; 0) {'{'}</p>
                  <p className="pl-8 text-green-400">// Show the keyword list</p>
                  <p className="pl-8">return <span className="text-purple-400">keywords</span>;</p>
                  <p className="pl-4">{'}'}</p>
                  <p>{'}'}</p>
                </div>
              </motion.div>

              {/* Small Feature 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="relative rounded-3xl border border-white/10 bg-zinc-900/50 p-6 group hover:border-white/20 transition-colors"
              >
                <Lock className="h-8 w-8 text-zinc-400 mb-4 group-hover:text-white transition-colors" />
                <h3 className="text-lg font-semibold text-white mb-2">Local demo history</h3>
                <p className="text-sm text-zinc-400">Recent checks store a short snippet in your browser. Avoid pasting confidential code.</p>
              </motion.div>

              {/* Small Feature 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="relative rounded-3xl border border-white/10 bg-zinc-900/50 p-6 group hover:border-white/20 transition-colors"
              >
                <Zap className="h-8 w-8 text-zinc-400 mb-4 group-hover:text-white transition-colors" />
                <h3 className="text-lg font-semibold text-white mb-2">Real-time Results</h3>
                <p className="text-sm text-zinc-400">The demo checks which sample keywords appear in the text you enter.</p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}
