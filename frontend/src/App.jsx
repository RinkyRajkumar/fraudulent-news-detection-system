import { useState } from "react";
import { AlertTriangle, Binary, CircleDot, X } from "lucide-react";
import { AnalyzerForm } from "./components/AnalyzerForm";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { ResultCard } from "./components/ResultCard";
import { SuspicionChecklist } from "./components/SuspicionChecklist";
import { analyzeArticle } from "./lib/api";

export function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResult(null);
    setIsLoading(true);

    try {
      const analysis = await analyzeArticle({ title, content });
      setResult(analysis);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div id="top" className="min-h-screen overflow-hidden bg-ink text-white">
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[640px] bg-[radial-gradient(circle_at_50%_-20%,rgba(255,255,255,0.11),transparent_54%)]" />
      <div className="relative z-10">
        <Navbar />

        <main className="mx-auto max-w-6xl px-5 pb-4 pt-16 sm:px-8 sm:pt-24">
          <section className="mx-auto max-w-3xl text-center">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
              <CircleDot size={12} className="text-white" />
              Powered by RoBERTa
            </div>

            <h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
              AI Fake News Detector
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 text-zinc-400 sm:text-lg">
              Analyze news headlines and articles using AI-powered credibility
              detection.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-zinc-600">
              <span className="flex items-center gap-2">
                <Binary size={14} />
                Model classification
              </span>
              <span className="hidden size-1 rounded-full bg-zinc-700 sm:block" />
              <span className="flex items-center gap-2">
                <AlertTriangle size={14} />
                Rule-based warning scan
              </span>
            </div>
          </section>

          <section className="mx-auto mt-14 max-w-4xl sm:mt-16">
            <div
              className={`grid items-start gap-5 ${
                result ? "lg:grid-cols-[1.12fr_0.88fr]" : ""
              }`}
            >
              <AnalyzerForm
                title={title}
                content={content}
                isLoading={isLoading}
                onTitleChange={setTitle}
                onContentChange={setContent}
                onSubmit={handleSubmit}
              />
              {result && <ResultCard result={result} />}
            </div>

            {error && (
              <div
                className="mt-5 flex items-start gap-3 rounded-xl border border-red-500/25 bg-red-500/[0.07] p-4 text-sm text-red-200"
                role="alert"
              >
                <AlertTriangle
                  size={18}
                  className="mt-0.5 shrink-0 text-red-400"
                />
                <p className="flex-1 leading-6">{error}</p>
                <button
                  type="button"
                  onClick={() => setError("")}
                  className="rounded-md p-1 text-red-300 transition hover:bg-red-500/10 hover:text-white"
                  aria-label="Dismiss error"
                >
                  <X size={15} />
                </button>
              </div>
            )}
          </section>

          <SuspicionChecklist result={result} />
        </main>

        <Footer />
      </div>
    </div>
  );
}

