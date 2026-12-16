import React from "react";

export function StaticNetworkFallback() {
  return (
    <div
      className="pointer-events-none flex h-[390px] w-full items-center justify-center sm:h-[460px] lg:h-[530px]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 420 420"
        className="h-full max-h-[380px] w-full max-w-[380px] opacity-90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="210" cy="210" r="155" stroke="#3478F6" strokeOpacity="0.45" strokeDasharray="6 6" />
        <circle cx="210" cy="210" r="110" stroke="#C9A45C" strokeOpacity="0.5" />
        <line x1="210" y1="210" x2="210" y2="55" stroke="#C9A45C" strokeWidth="1.5" />
        <line x1="210" y1="210" x2="68" y2="160" stroke="#3478F6" strokeWidth="1.5" />
        <line x1="210" y1="210" x2="352" y2="160" stroke="#3478F6" strokeWidth="1.5" />
        <line x1="210" y1="210" x2="112" y2="330" stroke="#C9A45C" strokeWidth="1.5" />
        <line x1="210" y1="210" x2="308" y2="330" stroke="#3478F6" strokeWidth="1.5" />
        <circle cx="210" cy="210" r="40" fill="#0B1F3A" stroke="#C9A45C" strokeWidth="2.5" />
        <circle cx="210" cy="55" r="24" fill="#071426" stroke="#3478F6" strokeWidth="2" />
        <circle cx="68" cy="160" r="24" fill="#071426" stroke="#60A5FA" strokeWidth="2" />
        <circle cx="352" cy="160" r="24" fill="#071426" stroke="#C9A45C" strokeWidth="2" />
        <circle cx="112" cy="330" r="24" fill="#071426" stroke="#E5C178" strokeWidth="2" />
        <circle cx="308" cy="330" r="24" fill="#071426" stroke="#38BDF8" strokeWidth="2" />
      </svg>
    </div>
  );
}
