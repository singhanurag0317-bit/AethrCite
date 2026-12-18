"use client";


import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LogOut, Upload, CheckCircle, History as HistoryIcon, FileText, Zap } from "lucide-react";
import { toast } from "sonner";
import { useState, useEffect, useRef } from "react";
import { Textarea } from "@/components/ui/textarea";
import { StaticAuth } from "@/lib/static-auth";
import { checkKeywords } from "@/lib/keyword-check.mjs";

interface HistoryItem {
    id: number;
    date: string;
    score: number;
    kind?: "keyword-coverage";
    preview: string;
}

export default function DashboardPage() {
    const router = useRouter();

    // Check authentication
    useEffect(() => {
        const session = StaticAuth.getSession();
        if (!session) {
            router.push("/login");
        }
    }, [router]);

    const handleLogout = () => {
        StaticAuth.logout();
    };

    // Browser-only demo check
    const [code, setCode] = useState("");
    const [result, setResult] = useState<ReturnType<typeof checkKeywords> | null>(null);
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const resultsRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to results when they appear
    useEffect(() => {
        if (result && resultsRef.current) {
            // Small delay to ensure DOM is fully rendered/animated
            setTimeout(() => {
                resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }, [result]);

    // Load history from localStorage on mount
    useEffect(() => {
        const savedHistory = localStorage.getItem('aethrcite_history');
        if (savedHistory) {
            try {
                setHistory(JSON.parse(savedHistory));
            } catch (e) {
                console.error("Failed to parse history", e);
            }
        }
    }, []);

    const saveHistory = (newHistory: HistoryItem[]) => {
        setHistory(newHistory);
        localStorage.setItem('aethrcite_history', JSON.stringify(newHistory));
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = "";
        if (!file) return;

        if (!/\.(txt|js|ts|jsx|tsx|py|java|html|css|json|md)$/i.test(file.name) || file.type === "application/pdf" || file.type.startsWith("image/")) {
            toast.error("Choose a text or source-code file. PDFs and images are not supported.");
            return;
        }
        if (file.size > 1024 * 1024) {
            toast.error("Choose a text file under 1 MiB.");
            return;
        }
        try {
            setCode(await file.text());
            setResult(null);
            toast.success(`Loaded ${file.name}`);
        } catch {
            toast.error("Could not read this file.");
        }
    };

    const runCheck = () => {
        if (!code.trim()) {
            toast.error("Please enter some code first.");
            return;
        }

        const check = checkKeywords(code);
        setResult(check);
        saveHistory([{
            id: Date.now(),
            date: new Date().toLocaleString(),
            score: check.score,
            kind: "keyword-coverage",
            preview: code.substring(0, 60) + (code.length > 60 ? "..." : ""),
        }, ...history]);
    };

    return (
        <div className="min-h-screen bg-zinc-950 p-6 text-zinc-100 font-sans selection:bg-white/20 relative overflow-hidden">
            {/* Subtle Grid Background from Welcome Page */}
            <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

            <div className="mx-auto max-w-7xl space-y-8 relative z-10">
                {/* Header */}
                <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-zinc-800 pb-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                            <span className="h-8 w-8 rounded-lg bg-white flex items-center justify-center text-sm text-black shadow-lg shadow-white/10 font-bold">A</span>
                            AethrCite Dashboard
                        </h1>
                        <p className="text-zinc-400 mt-1 pl-1">Write code own it.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <Button
                            variant="default" // or ghost/outline
                            className="bg-white hover:bg-zinc-200 text-black shadow-lg shadow-white/5 transition-all"
                            onClick={() => router.push("/history")}
                        >
                            <HistoryIcon className="mr-2 h-4 w-4" />
                            History
                        </Button>
                        <Button
                            variant="secondary"
                            className="bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white transition-colors border border-zinc-700"
                            onClick={handleLogout}
                        >
                            <LogOut className="mr-2 h-4 w-4" />
                            Sign Out
                        </Button>
                    </div>
                </header>

                <div className="grid gap-8 lg:grid-cols-1">
                    {/* Main Code & Results Area (Full Width) */}
                    <div className="space-y-8">
                        {/* Input Card */}
                        <Card className="border-zinc-800 bg-zinc-900/50 backdrop-blur-sm shadow-xl flex flex-col">
                            <CardHeader className="border-b border-zinc-800/50 pb-4">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="space-y-1">
                                        <CardTitle className="flex items-center gap-2 text-white">
                                            <FileText className="h-5 w-5 text-white" />
                                            Input Source Code
                                        </CardTitle>
                                        <CardDescription className="text-zinc-400">
                                            Paste sample code or upload a text file. This demo only checks for eight example keywords.
                                        </CardDescription>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-zinc-500 font-mono mr-2 hidden md:inline-block">
                                            {code.length} chars
                                        </span>
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            className="hidden"
                                            accept=".txt,.js,.ts,.jsx,.tsx,.py,.java,.html,.css,.json,.md"
                                            onChange={handleFileUpload}
                                        />
                                        <Button variant="outline" size="sm" className="border-zinc-700 bg-zinc-800/50 text-zinc-300 hover:bg-zinc-800 hover:text-white h-9" onClick={() => fileInputRef.current?.click()}>
                                            <Upload className="mr-2 h-3.5 w-3.5" />
                                            Upload
                                        </Button>
                                        <Button
                                            className="bg-white hover:bg-zinc-200 text-black font-medium h-9 px-4 text-sm transition-all shadow-lg shadow-white/10"
                                            onClick={runCheck}
                                        >
                                            <CheckCircle className="mr-2 h-3.5 w-3.5" />
                                            Run Keyword Check
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-0">
                                <Textarea
                                    className="min-h-[400px] w-full resize-y rounded-none border-0 bg-black/60 p-6 font-mono text-sm text-zinc-100 placeholder:text-zinc-700 focus-visible:ring-0 focus-visible:ring-offset-0 leading-relaxed"
                                    placeholder="// Paste your code here..."
                                    value={code}
                                    aria-label="Source code"
                                    onChange={(e) => { setCode(e.target.value); setResult(null); }}
                                    style={{ color: '#f4f4f5' }}
                                />
                            </CardContent>
                            {/* Footer removed to save space */}
                        </Card>

                        {/* Results Section */}
                        {result && (
                            <div
                                ref={resultsRef}
                                className="grid gap-6 md:grid-cols-2 animate-in fade-in slide-in-from-bottom-6 duration-700"
                            >
                                {/* Score Card */}
                                <Card className="border-zinc-800 bg-zinc-900/50 overflow-hidden relative group hover:border-zinc-700 transition-colors">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-zinc-500" />
                                    <CardHeader>
                                        <CardTitle className="text-white flex items-center gap-2">
                                            <Zap className="h-5 w-5 text-yellow-500" />
                                            Keyword Coverage (Demo)
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="flex flex-col items-center justify-center py-6">
                                        <div className="relative flex items-center justify-center h-48 w-48 rounded-full bg-zinc-800 shadow-2xl">
                                            <div className="absolute inset-0 rounded-full"
                                                style={{
                                                    background: `conic-gradient(#a1a1aa ${result.score * 3.6}deg, transparent 0deg)`,
                                                    mask: 'radial-gradient(transparent 60%, black 61%)',
                                                    WebkitMask: 'radial-gradient(transparent 60%, black 61%)'
                                                }}
                                            />
                                            <div className="flex flex-col items-center">
                                                <span className="text-5xl font-bold tracking-tighter text-zinc-100">
                                                    {result.score}%
                                                </span>
                                                <span className="text-xs uppercase tracking-widest text-zinc-500 mt-1">Sample keywords</span>
                                            </div>
                                        </div>
                                        <p className="mt-6 text-zinc-400 text-center max-w-xs">
                                            {result.keywords.length} of {result.total} example keywords found. This is not a similarity or AI detection score.
                                        </p>
                                    </CardContent>
                                </Card>

                                <Card className="border-zinc-800 bg-zinc-900/50">
                                    <CardHeader><CardTitle className="text-white">Keywords Found</CardTitle></CardHeader>
                                    <CardContent>
                                        <p className="font-mono text-zinc-300">
                                            {result.keywords.join(", ") || "No sample keywords in this input."}
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}

