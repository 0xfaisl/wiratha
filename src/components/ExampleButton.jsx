export default function ExampleButton({ label, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="px-[18px] py-[7px] border border-border rounded-full font-arabic text-[13px] text-text-secondary hover:border-terracotta hover:text-terracotta hover:bg-terracotta/[0.04] transition-all duration-200 cursor-pointer"
    >
      {label}
    </button>
  );
}
