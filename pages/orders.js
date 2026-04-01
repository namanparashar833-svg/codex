import { useEffect, useState } from 'react';

export default function OrdersPage() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const last = localStorage.getItem('lastOrder');
    if (last) setOrder(JSON.parse(last));
  }, []);

  const cancel = () => {
    localStorage.removeItem('lastOrder');
    setOrder(null);
  };

  return (
    <div>
      <h1 className="mb-4 text-xl font-semibold">Orders</h1>
      {!order ? (
        <p className="rounded-xl border border-border bg-card p-4 text-sm text-slate-300">No active orders.</p>
      ) : (
        <div className="space-y-3 rounded-xl border border-border bg-card p-4 text-sm">
          <p>Payment mode: {order.payment}</p>
          <p>Delivery name: {order.name}</p>
          <p>Address: {order.address}</p>
          <p>Phone: {order.phone}</p>
          <p className="text-xs text-slate-400">Seller notification payload includes name + address + phone.</p>
          <button onClick={cancel} className="rounded-lg bg-rose-600 px-3 py-2 text-xs">Cancel Order</button>
        </div>
      )}
    </div>
  );
}
