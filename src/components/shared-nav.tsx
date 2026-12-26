import Link from 'next/link';

export function SharedNav() {
  return (
    <nav aria-label="Main navigation" className="border-b border-gray-200 bg-white px-6 py-4">
      <Link href="/mcp-studio" className="font-semibold text-gray-900 hover:text-purple-600">
        MCP Studio
      </Link>
    </nav>
  );
}
