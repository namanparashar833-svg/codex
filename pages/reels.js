import ReelViewer from '../components/ReelViewer';
import { mockReels } from '../lib/data';

export default function ReelsPage() {
  return (
    <div className="snap-y snap-mandatory">
      <h1 className="mb-3 text-xl font-semibold">Reels</h1>
      <p className="mb-3 text-xs text-slate-400">Vertical 9:16 auto-play reels with one-video viewport and ad after every 7 reels.</p>
      {mockReels.map((reel, idx) => (
        <div key={reel.id}>
          <ReelViewer reel={reel} />
          {(idx + 1) % 7 === 0 && (
            <div className="mb-4 rounded-xl border border-accent/50 bg-accent/10 p-2 text-center text-xs text-violet-100">
              Reel Ad Break (₹1/hr pacing)
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
