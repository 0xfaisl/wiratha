const STYLES = {
  confirmed: "bg-confirmed-bg text-confirmed-text",
  inferred: "bg-inferred-bg text-inferred-text",
  speculative: "bg-speculative-bg text-speculative-text",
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
