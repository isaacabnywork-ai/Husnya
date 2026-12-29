import React from "react";

export function OrnamentDivider({ light = false }: { light?: boolean }) {
  const lineClass = light ? "bg-[#e7c980]/55" : "bg-[#c99738]/55";
  const diamondClass = light
    ? "border-[#e7c980] bg-[#f4d2d7]"
    : "border-[#c99738] bg-[#b86b77]/20";

  return (
    <div
      className="flex items-center justify-center gap-3 my-4"
      aria-hidden="true"
    >
      <span className={`w-12 h-[1px] ${lineClass}`} />
      <span className={`w-2 h-2 rotate-45 border ${diamondClass}`} />
      <span className={`w-1.5 h-1.5 rotate-45 bg-[#c99738]`} />
      <span className={`w-2 h-2 rotate-45 border ${diamondClass}`} />
      <span className={`w-12 h-[1px] ${lineClass}`} />
    </div>
  );
}
