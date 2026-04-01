import { useMemo, useState } from 'react';
import PostCard from '../components/PostCard';
import { mockFeed } from '../lib/data';

export default function HomePage() {
  const [visible, setVisible] = useState(8);
  const items = useMemo(() => mockFeed.slice(0, visible), [visible]);

  return (
    <div>
      <h1 className="mb-3 text-xl font-bold">Shosel Network</h1>
      <p className="mb-4 text-sm text-slate-400">Social-first feed with reels + posts and ad pacing after 8 posts.</p>
      {items.map((item, idx) => (
        <div key={item.id}>
          <PostCard item={item} />
          {(idx + 1) % 8 === 0 && (
            <div className="mb-3 rounded-xl border border-accent/40 bg-accent/10 p-3 text-xs text-violet-200">
              Sponsored slot • ₹1/hour ad budget aware.
            </div>
          )}
        </div>
      ))}
      {visible < mockFeed.length && (
        <button onClick={() => setVisible((v) => v + 8)} className="w-full rounded-lg bg-accent px-3 py-2 text-sm">
          Load more (Infinite scroll stub)
        </button>
      )}
    </div>
  );
}
