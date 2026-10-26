"use client";

import * as React from "react";
import { Sliders } from "lucide-react";

interface DevStateSwitcherProps {
  states: { id: string; label: string }[];
  activeState: string;
  onSelectState: (id: string) => void;
}

export function DevStateSwitcher({
  states,
  activeState,
  onSelectState,
}: DevStateSwitcherProps) {
  // Only render when explicit dev flag NEXT_PUBLIC_UI_STATES=1 is active
  if (process.env.NEXT_PUBLIC_UI_STATES !== "1") {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-slate-900/90 text-white rounded-2xl p-3 shadow-2xl border border-slate-700/80 backdrop-blur-md text-xs max-w-xs">
      <div className="flex items-center gap-1.5 font-bold mb-2 text-cyan-400">
        <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Dev State Switcher</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {states.map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={() => onSelectState(st.id)}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all cursor-pointer ${
              activeState === st.id
                ? "bg-[#0066FF] text-white shadow-xs"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {st.label}
          </button>
        ))}
      </div>
    </div>
  );
}
