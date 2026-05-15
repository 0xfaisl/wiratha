const STYLES = {
  confirmed: "bg-confirmed-bg text-[#16a34a]",
  inferred: "bg-inferred-bg text-[#d97706]",
  speculative: "bg-speculative-bg text-[#dc2626]",
};

export default function ConfidenceTag({ level }) {
  return (
    <span
      className={`inline-block px-2.5 py-0.5 rounded-full font-mono text-[11px] font-medium ${STYLES[level] || ""}`}
    >
      {level}
    </span>
  );
}
