import Link from 'next/link';
import { walletTransactions } from '../lib/data';

export default function ProfilePage() {
  return (
    <div className="space-y-4">
      <section className="rounded-xl border border-border bg-card p-4">
        <h1 className="text-xl font-semibold">@shosel_user</h1>
        <p className="text-sm text-slate-400">Creator + Seller from India</p>
      </section>

      <section className="rounded-xl border border-border bg-card p-4">
        <h2 className="mb-2 font-semibold">Wallet</h2>
        <p className="text-lg font-bold">₹3,240</p>
        <div className="mt-2 space-y-1 text-xs text-slate-300">
          {walletTransactions.map((tx) => (
            <p key={tx.id}>{tx.type}: ₹{tx.amount} • {tx.note}</p>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-4">
        <h2 className="mb-2 font-semibold">Seller Dashboard</h2>
        <ul className="space-y-1 text-sm text-slate-300">
          <li>Products: 12</li>
          <li>Orders: 9</li>
          <li>Earnings: ₹18,400</li>
          <li>Free seller credits: 3 → lock at 0</li>
        </ul>
        <div className="mt-3 flex gap-2 text-xs">
          <Link className="rounded bg-accent px-3 py-1" href="/store">Manage Products</Link>
          <Link className="rounded bg-slate-800 px-3 py-1" href="/orders">Orders</Link>
        </div>
      </section>
    </div>
  );
}
