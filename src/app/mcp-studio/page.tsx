'use client';

import { useState, useEffect } from 'react';
import { SharedNav } from '@/components/shared-nav';

interface MCPTool {
  name: string;
  description: string;
  inputSchema: any;
  category: string;
  source: 'builtin' | 'github-marketplace';
}

export default function MCPStudioPage() {
  const [tools, setTools] = useState<MCPTool[]>([]);
  const [selectedTool, setSelectedTool] = useState<MCPTool | null>(null);
  const [args, setArgs] = useState<string>('{}');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [serverInfo, setServerInfo] = useState<any>(null);

  useEffect(() => {
    loadServerInfo();
    loadTools();
  }, []);

  const loadServerInfo = async () => {
    try {
      const res = await fetch('/api/mcp');
      const data = await res.json();
      setServerInfo(data);
    } catch (e) {
      console.error('Failed to load server info:', e);
    }
  };

  const loadTools = async () => {
    try {
      const res = await fetch('/api/mcp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          method: 'tools/list',
        }),
      });
      const data = await res.json();
      setTools(data.result?.tools || []);
    } catch (e) {
      console.error('Failed to load tools:', e);
    }
  };

  const executeTool = async () => {
    if (!selectedTool) return;
    setLoading(true);
    setResult(null);

    try {
      const parsedArgs = JSON.parse(args);
      const res = await fetch('/api/mcp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: Date.now(),
          method: 'tools/call',
          params: {
            name: selectedTool.name,
            arguments: parsedArgs,
          },
        }),
      });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setResult({
        error: 'Execution failed',
        message: e instanceof Error ? e.message : 'Unknown error',
      });
    } finally {
      setLoading(false);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      constitution: 'bg-indigo-100 text-indigo-700',
      evidence: 'bg-blue-100 text-blue-700',
      governance: 'bg-purple-100 text-purple-700',
      marketplace: 'bg-green-100 text-green-700',
      telemetry: 'bg-amber-100 text-amber-700',
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  const builtinCount = tools.filter(t => t.source === 'builtin').length;
  const marketplaceCount = tools.filter(t => t.source === 'github-marketplace').length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      <SharedNav />
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 text-white p-8 rounded-2xl mb-8 shadow-2xl">
          <h1 className="text-4xl font-bold mb-3">🔌 MCP Studio</h1>
          <p className="text-indigo-200 text-lg mb-4">
            The world's first <strong>self-evolving MCP registry</strong> that dynamically discovers tools from GitHub Marketplace.
          </p>
          {serverInfo && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-white/10 p-3 rounded-lg">
                <div className="text-xs opacity-75">Protocol</div>
                <div className="text-xl font-bold">{serverInfo.protocol}</div>
              </div>
              <div className="bg-white/10 p-3 rounded-lg">
                <div className="text-xs opacity-75">Built-in Tools</div>
                <div className="text-xl font-bold">{builtinCount}</div>
              </div>
              <div className="bg-white/10 p-3 rounded-lg">
                <div className="text-xs opacity-75">Marketplace Tools</div>
                <div className="text-xl font-bold text-green-300">{marketplaceCount}</div>
              </div>
              <div className="bg-white/10 p-3 rounded-lg">
                <div className="text-xs opacity-75">Constitution</div>
                <div className="text-sm font-bold">Evidence-Led</div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Tools List */}
          <div className="lg:col-span-1 bg-white p-6 rounded-xl border border-gray-200 shadow-sm max-h-[700px] overflow-y-auto">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              📦 Available Tools
              <button onClick={loadTools} className="text-sm text-indigo-600 hover:text-indigo-800">
                ↻ Refresh
              </button>
            </h2>
            <div className="space-y-2">
              {tools.map((tool) => (
                <button
                  key={tool.name}
                  onClick={() => {
                    setSelectedTool(tool);
                    setResult(null);
                    // Pre-fill args with required fields
                    const required = tool.inputSchema.required || [];
                    const prefilled: any = {};
                    required.forEach((field: string) => {
                      prefilled[field] = '';
                    });
                    setArgs(JSON.stringify(prefilled, null, 2));
                  }}
                  className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                    selectedTool?.name === tool.name
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="font-bold text-sm text-gray-900 truncate">{tool.name}</div>
                    <span className={`text-xs px-2 py-0.5 rounded whitespace-nowrap ${getCategoryColor(tool.category)}`}>
                      {tool.category}
                    </span>
                  </div>
                  <div className="text-xs text-gray-600 line-clamp-2">{tool.description}</div>
                  <div className="text-xs mt-1">
                    {tool.source === 'github-marketplace' ? (
                      <span className="text-green-600 font-semibold">🌐 GitHub Marketplace</span>
                    ) : (
                      <span className="text-gray-500">⚙️ Built-in</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Execution Panel */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Tool Info */}
            {selectedTool && (
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedTool.name}</h2>
                    <p className="text-gray-600 mt-1">{selectedTool.description}</p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-bold ${getCategoryColor(selectedTool.category)}`}>
                    {selectedTool.category}
                  </span>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-sm font-bold text-gray-700 mb-2">Input Schema</h3>
                  <pre className="text-xs text-gray-600 overflow-auto">
                    {JSON.stringify(selectedTool.inputSchema, null, 2)}
                  </pre>
                </div>
              </div>
            )}

            {/* Execution Form */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-3">🚀 Execute Tool</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Arguments (JSON)
                  </label>
                  <textarea
                    value={args}
                    onChange={(e) => setArgs(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    rows={6}
                    placeholder='{"productId": "abc123"}'
                  />
                </div>

                <button
                  onClick={executeTool}
                  disabled={!selectedTool || loading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? '⏳ Executing...' : '🚀 Execute Tool'}
                </button>
              </div>
            </div>

            {/* Result */}
            {result && (
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-3">📊 Result</h3>
                <pre className={`p-4 rounded-lg text-xs overflow-auto max-h-96 ${
                  result.error ? 'bg-red-50 text-red-800' : 'bg-gray-900 text-green-400'
                }`}>
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
            )}

            {!selectedTool && (
              <div className="bg-white p-12 rounded-xl border border-gray-200 shadow-sm text-center">
                <div className="text-6xl mb-4">🔌</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Select a Tool</h3>
                <p className="text-gray-600">
                  Choose a tool from the left panel to see its details and execute it.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 bg-indigo-50 border border-indigo-200 p-6 rounded-xl">
          <h3 className="font-bold text-indigo-900 mb-2">🌟 Revolutionary Features</h3>
          <ul className="text-sm text-indigo-800 space-y-1">
            <li>✅ <strong>JSON-RPC 2.0 Protocol:</strong> Industry-standard MCP compatibility</li>
            <li>✅ <strong>Dynamic GitHub Discovery:</strong> Tools auto-discovered from GitHub Marketplace</li>
            <li>✅ <strong>Constitution-Compliant:</strong> All tools respect platform principles</li>
            <li>✅ <strong>Privacy-First:</strong> No PII logged, local execution only</li>
            <li>✅ <strong>Self-Evolving:</strong> New marketplace tools appear automatically</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
