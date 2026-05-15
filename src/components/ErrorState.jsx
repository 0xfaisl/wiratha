export default function ErrorState({ message, onRetry, onShowCached, hasCached }) {
  return (
    <div className="max-w-[480px] mx-auto mt-12 bg-surface border border-speculative/30 rounded-2xl p-8 text-center shadow-warm">
      <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
        {message}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="px-7 py-3 bg-terracotta text-white rounded-xl font-sans text-sm font-medium hover:bg-terracotta-dark transition-all duration-200 cursor-pointer"
      >
        Try Again
      </button>
      {hasCached && (
        <button
          type="button"
          onClick={onShowCached}
          className="block mx-auto mt-3 px-7 py-3 border border-border rounded-xl bg-surface text-text-secondary font-sans text-sm font-medium hover:border-terracotta hover:text-terracotta transition-all duration-200 cursor-pointer"
        >
          Show Previous Result
        </button>
      )}
    </div>
  );
}
