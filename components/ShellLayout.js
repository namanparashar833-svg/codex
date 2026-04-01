import Link from 'next/link';
import { useRouter } from 'next/router';

const navItems = [
  ['Home', '/'],
  ['Explore', '/explore'],
  ['Reels', '/reels'],
  ['Create', '/create'],
  ['Messages', '/messages'],
  ['Store', '/store'],
  ['Alerts', '/notifications'],
  ['Profile', '/profile']
];

export default function ShellLayout({ children }) {
  const router = useRouter();

  return (
    <div className="min-h-full pb-24">
      <main className="mx-auto w-full max-w-md px-4 pt-4 md:max-w-3xl">{children}</main>
      <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card/90 p-2 backdrop-blur">
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1 text-xs md:max-w-3xl md:grid-cols-8">
          {navItems.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={`rounded-lg px-2 py-2 text-center transition ${
                router.pathname === href ? 'bg-accent text-white' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
