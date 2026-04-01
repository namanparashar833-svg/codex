import Image from 'next/image';
import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <Link href={`/product/${product.id}`} className="rounded-xl border border-border bg-card p-3">
      <div className="relative mb-2 h-32 overflow-hidden rounded-lg">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <p className="line-clamp-1 text-sm">{product.name}</p>
      <p className="text-xs text-slate-400">{product.brand}</p>
      <p className="text-sm font-semibold">₹{product.price} <span className="text-xs text-slate-500 line-through">₹{product.mrp}</span></p>
    </Link>
  );
}
