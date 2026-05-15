import { useId } from "react";

export default function Tooltip({ text, children }) {
  const id = useId();

  if (!text) return children;

  return (
    <div className="relative group" tabIndex={0} aria-describedby={id}>
      {children}
      <div
        id={id}
        role="tooltip"
        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-text text-white px-3 py-2 rounded-lg text-xs leading-relaxed max-w-[260px] opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150 z-50 pointer-events-none whitespace-normal"
      >
        {text}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-text" />
      </div>
    </div>
  );
}
