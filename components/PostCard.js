export default function PostCard({ item }) {
  return (
    <article className="mb-3 rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="mb-2 flex justify-between text-sm text-slate-400">
        <span>@{item.user}</span>
        <span>{item.type.toUpperCase()}</span>
      </div>
      <p className="mb-3 text-sm text-slate-100">{item.text}</p>
      <div className="flex justify-between text-xs text-slate-400">
        <button>❤️ {item.likes}</button>
        <button>💬 {item.comments}</button>
        <button>🔁 {item.shares}</button>
      </div>
    </article>
  );
}
