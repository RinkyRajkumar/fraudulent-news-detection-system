import {
  AlertCircle,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

const STATE_STYLES = {
  FAKE: {
    border: "border-red-500/25",
    surface: "bg-red-500/[0.06]",
    text: "text-red-400",
    bar: "bg-red-500",
    icon: ShieldAlert,
  },
  REAL: {
    border: "border-emerald-500/25",
    surface: "bg-emerald-500/[0.06]",
    text: "text-emerald-400",
    bar: "bg-emerald-500",
    icon: ShieldCheck,
  },
};

export function ResultCard({ result }) {
  const state = STATE_STYLES[result.prediction] || STATE_STYLES.FAKE;
  const ResultIcon = state.icon;
  const confidence = Math.round(result.confidence * 100);
  const riskTextClass =
    result.risk_level === "High Risk"
      ? "text-red-400"
      : result.risk_level === "Low Risk"
        ? "text-emerald-400"
        : "text-amber-300";

  return (
    <section
      className={`animate-fade-up rounded-2xl border ${state.border} ${state.surface} p-5 shadow-panel sm:p-7`}
      aria-live="polite"
      aria-label="Analysis result"
    >
      <div className="flex items-start justify-between gap-5">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            AI prediction
          </p>
          <div className="flex items-center gap-3">
            <ResultIcon className={state.text} size={28} />
            <h2
              className={`text-3xl font-semibold tracking-[-0.04em] ${state.text}`}
            >
              {result.prediction}
            </h2>
          </div>
        </div>
        <span
          className={`rounded-full border ${state.border} px-3 py-1.5 text-xs font-semibold ${riskTextClass}`}
        >
          {result.risk_level}
        </span>
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-end justify-between">
          <span className="text-sm text-zinc-400">Model confidence</span>
          <span className="font-mono text-2xl font-medium text-white">
            {confidence}%
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full rounded-full ${state.bar} transition-[width] duration-700 ease-out`}
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>

      <div className="mt-8 border-t border-white/10 pt-6">
        <div className="mb-4 flex items-center gap-2">
          {result.warnings.length ? (
            <AlertCircle size={16} className="text-zinc-400" />
          ) : (
            <CheckCircle2 size={16} className="text-emerald-400" />
          )}
          <h3 className="text-sm font-medium text-zinc-200">
            Rule-based review
          </h3>
        </div>

        {result.warnings.length ? (
          <ul className="space-y-2.5">
            {result.warnings.map((warning) => (
              <li
                key={warning}
                className="flex gap-3 text-sm leading-6 text-zinc-400"
              >
                <span className="mt-2.5 size-1 shrink-0 rounded-full bg-zinc-500" />
                {warning}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm leading-6 text-zinc-400">
            No common heuristic warning signs were detected in this text.
          </p>
        )}
      </div>

      <p className="mt-6 rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-xs leading-5 text-zinc-500">
        This is an AI prediction, not guaranteed fact-checking.
      </p>
    </section>
  );
}

