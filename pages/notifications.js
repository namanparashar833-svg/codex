export default function NotificationsPage() {
  const alerts = [
    'Your reel reached 4,200 views.',
    'Order #ORD-92 placed: COD requested.',
    'Seller credit remaining: 2 free orders.'
  ];
  return (
    <div>
      <h1 className="mb-4 text-xl font-semibold">Notifications</h1>
      <div className="space-y-2">
        {alerts.map((alert) => (
          <div key={alert} className="rounded-xl border border-border bg-card p-3 text-sm">{alert}</div>
        ))}
      </div>
    </div>
  );
}
