import { useEffect, useRef } from 'react';

export default function ReelViewer({ reel }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  }, [reel.id]);

  return (
    <section className="relative mb-4 h-[78vh] snap-start overflow-hidden rounded-2xl border border-border bg-black">
      <video ref={videoRef} src={reel.videoUrl} className="h-full w-full object-cover" loop muted playsInline />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 p-4">
        <p className="text-sm font-semibold">@{reel.creator}</p>
        <p className="text-xs text-slate-300">{reel.caption}</p>
      </div>
    </section>
  );
}
