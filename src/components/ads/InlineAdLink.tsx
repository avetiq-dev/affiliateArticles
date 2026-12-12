"use client";

import { useImageReady } from "./useImageReady";

/** In-content ad banner that stays hidden until its image has fully loaded. */
export default function InlineAdLink({
  href,
  imageUrl,
  label,
  imgClassName,
}: {
  href: string;
  imageUrl: string;
  label: string;
  imgClassName: string;
}) {
  const { status, imgProps } = useImageReady();
  if (status === "error") return null;

  return (
    <div
      className={`flex flex-col gap-1 transition-opacity duration-300 ${
        status === "ready" ? "opacity-100" : "opacity-0 pointer-events-none h-0 overflow-hidden"
      }`}
      aria-hidden={status !== "ready"}
    >
      <span className="self-start text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        {label}
      </span>
      <a href={href} className="block" rel="sponsored noopener noreferrer" target="_blank">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...imgProps} src={imageUrl} alt="" className={imgClassName} />
      </a>
    </div>
  );
}
