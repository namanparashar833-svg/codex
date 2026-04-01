export default function CreatePage() {
  return (
    <div>
      <h1 className="mb-4 text-xl font-semibold">Create</h1>
      <form className="space-y-3 rounded-xl border border-border bg-card p-4">
        <input className="w-full rounded-lg bg-slate-900 p-2 text-sm" placeholder="Post caption" />
        <select className="w-full rounded-lg bg-slate-900 p-2 text-sm">
          <option>Post</option>
          <option>Reel</option>
          <option>Product Listing</option>
        </select>
        <input type="file" className="w-full text-xs" />
        <button className="rounded-lg bg-accent px-4 py-2 text-sm">Publish</button>
      </form>
    </div>
  );
}
