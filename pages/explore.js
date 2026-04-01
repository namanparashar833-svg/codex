import { products, mockFeed } from '../lib/data';

export default function ExplorePage() {
  return (
    <div>
      <h1 className="mb-4 text-xl font-semibold">Explore</h1>
      <div className="grid grid-cols-2 gap-2">
        {mockFeed.slice(0, 6).map((item) => (
          <div key={item.id} className="rounded-xl border border-border bg-card p-3 text-xs text-slate-300">#{item.text}</div>
        ))}
      </div>
      <h2 className="mb-2 mt-5 text-sm font-semibold text-slate-200">Trending Categories</h2>
      <div className="flex flex-wrap gap-2 text-xs">
        {[...new Set(products.map((p) => p.category))].map((cat) => (
          <span key={cat} className="rounded-full border border-border px-3 py-1">{cat}</span>
        ))}
      </div>
    </div>
  );
}
