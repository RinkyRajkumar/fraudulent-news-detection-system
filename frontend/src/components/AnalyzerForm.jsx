import { ArrowRight, LoaderCircle, Sparkles } from "lucide-react";

export function AnalyzerForm({
  title,
  content,
  isLoading,
  onTitleChange,
  onContentChange,
  onSubmit,
}) {
  const isDisabled = isLoading || !title.trim() || !content.trim();

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-white/10 bg-panel/95 p-5 shadow-panel sm:p-7"
    >
      <div className="mb-7 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Analysis input
          </p>
          <h2 className="text-xl font-semibold tracking-tight text-white">
            Check a news story
          </h2>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300">
          <Sparkles size={18} />
        </span>
      </div>

      <div className="space-y-5">
        <div>
          <div className="mb-2.5 flex items-center justify-between gap-4">
            <label
              htmlFor="headline"
              className="text-sm font-medium text-zinc-200"
            >
              News headline
            </label>
            <span className="text-xs text-zinc-600">{title.length}/500</span>
          </div>
          <input
            id="headline"
            name="headline"
            type="text"
            value={title}
            maxLength={500}
            onChange={(event) => onTitleChange(event.target.value)}
            placeholder="Paste the article headline"
            autoComplete="off"
            className="field-control h-12"
          />
        </div>

        <div>
          <div className="mb-2.5 flex items-center justify-between gap-4">
            <label
              htmlFor="content"
              className="text-sm font-medium text-zinc-200"
            >
              Article content
            </label>
            <span className="text-xs text-zinc-600">
              {content.length.toLocaleString()}/20,000
            </span>
          </div>
          <textarea
            id="content"
            name="content"
            value={content}
            maxLength={20_000}
            onChange={(event) => onContentChange(event.target.value)}
            placeholder="Paste the article text you want to analyze..."
            className="field-control min-h-48 resize-y py-3.5"
          />
        </div>

        <button
          type="submit"
          disabled={isDisabled}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-black transition duration-200 hover:bg-zinc-200 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
        >
          {isLoading ? (
            <>
              <LoaderCircle size={17} className="animate-spin" />
              Analyzing credibility
            </>
          ) : (
            <>
              Analyze article
              <ArrowRight size={17} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

