export default function ErrorState({ message, onRetry, onShowDemo }) {
  return (
    <div className="max-w-[480px] mx-auto mt-12 bg-surface border border-speculative/30 rounded-2xl p-8 text-center shadow-warm" role="alert">
      <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
        {message}
      </p>
      <div className="flex gap-3 justify-center">
        <button
          type="button"
          onClick={onRetry}
          className="px-7 py-3 bg-terracotta-dark text-white rounded-xl font-sans text-sm font-medium hover:bg-terracotta-darker focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 transition-all duration-200 cursor-pointer"
        >
          Try Again
        </button>
        <button
          type="button"
          onClick={onShowDemo}
          className="px-7 py-3 border border-border rounded-xl bg-surface text-text-secondary font-sans text-sm font-medium hover:border-terracotta-dark hover:text-terracotta-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 transition-all duration-200 cursor-pointer"
        >
          Show Demo Result
        </button>
      </div>
    </div>
  );
}
