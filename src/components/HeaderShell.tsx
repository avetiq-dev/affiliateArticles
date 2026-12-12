"use client";

import { useEffect, useState } from "react";

export default function HeaderShell({
  initialOffsetPx,
  children,
}: {
  initialOffsetPx: number;
  children: React.ReactNode;
}) {
  const [offsetPx, setOffsetPx] = useState(initialOffsetPx);

  useEffect(() => {
    function handleDismiss() {
      setOffsetPx(0);
    }
    window.addEventListener("top-anchor-dismissed", handleDismiss);
    return () => window.removeEventListener("top-anchor-dismissed", handleDismiss);
  }, []);

  return (
    <>
      {offsetPx > 0 && <div style={{ height: offsetPx }} aria-hidden="true" />}
      <header
        className="sticky z-30 bg-white/90 backdrop-blur-md border-b border-slate-200"
        style={{ top: offsetPx }}
      >
        {children}
      </header>
    </>
  );
}
