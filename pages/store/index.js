import { useMemo, useState } from 'react';
import ProductCard from '../../components/ProductCard';
import { products } from '../../lib/data';

export default function StorePage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(products.map((p) => p.category))];

  const filtered = useMemo(
    () => products.filter((p) => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase())),
    [query, category]
  );

  return (
    <div>
      <h1 className="mb-4 text-xl font-semibold">Store</h1>
      <input value={query} onChange={(e) => setQuery(e.target.value)} className="mb-3 w-full rounded-lg bg-slate-900 p-2 text-sm" placeholder="Search products" />
      <div className="mb-3 flex gap-2 overflow-auto pb-1 text-xs">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setCategory(cat)} className={`rounded-full px-3 py-1 ${cat === category ? 'bg-accent' : 'bg-slate-800'}`}>
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
}
