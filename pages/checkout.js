import { useState } from 'react';
import { useRouter } from 'next/router';

export default function CheckoutPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', address: '', phone: '' });

  const submit = (e) => {
    e.preventDefault();
    const payload = { ...form, product: router.query.product, payment: 'Cash on Delivery' };
    localStorage.setItem('lastOrder', JSON.stringify(payload));
    router.push('/orders');
  };

  return (
    <div>
      <h1 className="mb-3 text-xl font-semibold">Checkout (COD only)</h1>
      <form onSubmit={submit} className="space-y-2 rounded-xl border border-border bg-card p-4">
        {['name', 'address', 'phone'].map((field) => (
          <input
            key={field}
            required
            value={form[field]}
            onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
            placeholder={`Delivery ${field}`}
            className="w-full rounded-lg bg-slate-900 p-2 text-sm"
          />
        ))}
        <button className="rounded-lg bg-accent px-4 py-2 text-sm">Place Order</button>
      </form>
    </div>
  );
}
