export default function ArticleImage({
  src,
  alt,
  aspect = "aspect-video",
}: {
  src?: string;
  alt: string;
  aspect?: string;
}) {
  if (!src) {
    return (
      <div
        className={`${aspect} w-full rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center gap-1 text-slate-300`}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
        <span className="text-[11px] font-medium">No image yet</span>
      </div>
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={`${aspect} w-full rounded-lg object-cover`} />;
}
