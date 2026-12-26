import Link from 'next/link';

export function SharedNav() {
  return (
    <nav aria-label="Main navigation" className="border-b border-gray-200 bg-white px-6 py-4">
      <div className="mx-auto flex max-w-7xl gap-6">
        <Link href="/interface" className="font-semibold text-gray-900 hover:text-purple-600">
          Interface
        </Link>
        <Link href="/mcp-studio" className="font-semibold text-gray-900 hover:text-purple-600">
          MCP Studio
        </Link>
        <Link href="/evidence-review" className="font-semibold text-gray-900 hover:text-purple-600">
          Evidence Review
        </Link>
      </div>
    </nav>
  );
}
