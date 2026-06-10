import {
  AlignLeft,
  CaseUpper,
  Check,
  CircleAlert,
  FileSearch,
} from "lucide-react";

const CHECKS = [
  {
    title: "Emotional or clickbait language",
    description: "Flags common urgency and sensational phrases.",
    icon: CircleAlert,
    match: "clickbait",
  },
  {
    title: "Too many capital letters",
    description: "Checks for unusually high uppercase usage.",
    icon: CaseUpper,
    match: "capital letters",
  },
  {
    title: "Very short content",
    description: "Flags article text under 100 characters.",
    icon: AlignLeft,
    match: "very short",
  },
  {
    title: "Missing source indicators",
    description: "Looks for reports, studies, officials, or agencies.",
    icon: FileSearch,
    match: "source indicators",
  },
];

export function SuspicionChecklist({ result }) {
  return (
    <section className="mt-20 sm:mt-24" aria-labelledby="checklist-title">
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
          Heuristic layer
        </p>
        <h2
          id="checklist-title"
          className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
        >
          Suspicion checklist
        </h2>
        <p className="mt-3 text-sm leading-6 text-zinc-500">
          TruthLens pairs the model prediction with four transparent content
          checks.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {CHECKS.map((check) => {
          const Icon = check.icon;
          const isDetected = result?.warnings.some((warning) =>
            warning.toLowerCase().includes(check.match),
          );
          const hasResult = Boolean(result);

          return (
            <article
              key={check.title}
              className={`rounded-2xl border p-5 transition-colors ${
                isDetected
                  ? "border-red-500/25 bg-red-500/[0.04]"
                  : "border-white/10 bg-white/[0.025]"
              }`}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-black/30 text-zinc-300">
                  <Icon size={18} />
                </span>
                <span
                  className={`grid size-6 place-items-center rounded-full border ${
                    isDetected
                      ? "border-red-500/30 bg-red-500/10 text-red-400"
                      : hasResult
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                        : "border-white/10 text-zinc-700"
                  }`}
                >
                  {hasResult && <Check size={13} strokeWidth={2.5} />}
                </span>
              </div>
              <h3 className="text-sm font-medium text-zinc-100">
                {check.title}
              </h3>
              <p className="mt-2 text-xs leading-5 text-zinc-500">
                {check.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

