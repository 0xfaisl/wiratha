export default function ExampleButton({ label, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      lang="ar"
      className="px-4 py-2 bg-terracotta/[0.05] border border-terracotta/20 rounded-full font-arabic text-[13px] text-clay hover:bg-terracotta/[0.12] hover:border-terracotta/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 transition-all duration-200 cursor-pointer"
    >
      {label}
    </button>
  );
}
