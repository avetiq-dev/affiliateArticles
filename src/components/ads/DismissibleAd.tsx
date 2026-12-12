"use client";

import { useEffect, useRef, useState } from "react";
import { useImageReady } from "./useImageReady";

export default function DismissibleAd({
  imageUrl,
  partnerUrl,
  label,
  closeLabel,
  wrapperClassName,
  imgClassName,
  labelStyle = "above",
  onClose,
}: {
  imageUrl: string;
  partnerUrl: string;
  label: string;
  closeLabel: string;
  wrapperClassName: string;
  imgClassName: string;
  labelStyle?: "above" | "badge";
  onClose?: () => void;
}) {
  const [visible, setVisible] = useState(true);
  const { status, imgProps } = useImageReady();

  // An ad whose image fails to load is treated as dismissed, so the layout
  // (e.g. the space reserved under the top anchor) collapses.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });
  useEffect(() => {
    if (status === "error") onCloseRef.current?.();
  }, [status]);

  if (!visible || status === "error") return null;

  function dismiss() {
    setVisible(false);
    onClose?.();
  }

  return (
    <div
      className={`${wrapperClassName} transition-opacity duration-300 ${
        status === "ready" ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={status !== "ready"}
    >
      <div className="relative inline-flex flex-col gap-1">
        {labelStyle === "above" && (
          <span className="self-start text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            {label}
          </span>
        )}
        <div className="relative inline-block">
          <button
            onClick={dismiss}
            aria-label={closeLabel}
            className="absolute -top-2 -right-2 z-10 flex items-center justify-center w-5 h-5 rounded-full bg-slate-800 text-white text-xs leading-none shadow hover:bg-slate-700"
          >
            ×
          </button>
          {labelStyle === "badge" && (
            <span className="absolute top-1 left-1 z-10 px-1.5 py-0.5 rounded bg-slate-900/70 text-white text-[9px] font-semibold uppercase tracking-widest">
              {label}
            </span>
          )}
          <a href={partnerUrl} rel="sponsored noopener noreferrer" target="_blank" className="block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...imgProps} src={imageUrl} alt="" className={imgClassName} />
          </a>
        </div>
      </div>
    </div>
  );
}
