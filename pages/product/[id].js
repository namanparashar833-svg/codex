import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { products } from '../../lib/data';

export default function ProductDetailPage() {
  const { query } = useRouter();
  const product = products.find((item) => item.id === query.id) || products[0];

  return (
    <div className="space-y-3">
      <div className="relative h-72 overflow-hidden rounded-2xl border border-border">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <h1 className="text-xl font-semibold">{product.name}</h1>
      <p className="text-sm text-slate-300">{product.logo} {product.brand}</p>
      <p className="text-lg font-bold">₹{product.price} <span className="text-sm text-slate-500 line-through">₹{product.mrp}</span></p>
      <p className="text-sm text-slate-400">{product.description}</p>
      <div className="grid grid-cols-2 gap-2">
        <button className="rounded-lg bg-slate-800 py-2 text-sm">Add to Cart</button>
        <Link href={`/checkout?product=${product.id}`} className="rounded-lg bg-accent py-2 text-center text-sm">Buy Now</Link>
      </div>
    </div>
  );
}
