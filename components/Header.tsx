import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      <Link href="/" className="font-bold text-lg">CardVault</Link>
      <nav className="flex gap-4 text-sm">
        <Link href="/collection">My Collection</Link>
        <Link href="/trades">Trades</Link>
      </nav>
    </header>
  );
}
